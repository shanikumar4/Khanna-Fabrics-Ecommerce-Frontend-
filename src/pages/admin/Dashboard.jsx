import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import AdminLayout from '../../layouts/AdminLayout';
import { getDashboardStats, getSalesReport, exportOrdersCSV } from '../../api/admin.api';
import { getAllOrders, updateOrderStatus } from '../../api/orders.api';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import getStatusColor from '../../utils/getStatusColor';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const MetricCard = ({ title, value, icon, sub }) => (
  <div className="bg-white rounded-2xl border-hairline p-6">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-label text-bark-light mb-2">{title}</p>
        <p className="font-display text-3xl text-bark">{value}</p>
        {sub && <p className="text-xs text-bark-light mt-1 font-body">{sub}</p>}
      </div>
      <span className="text-3xl">{icon}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats]   = useState(null);
  const [sales, setSales]   = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    Promise.all([getDashboardStats(), getSalesReport(), getAllOrders({ limit: 10 })])
      .then(([statsData, salesData, ordersData]) => {
        setStats(statsData.stats || statsData);
        setSales(salesData.salesData || salesData.data || []);
        setOrders(ordersData.orders || ordersData || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleExport = async () => {
    setExporting(true);
    try { await exportOrdersCSV(); toast.success('CSV downloaded!'); }
    catch { toast.error('Export failed'); }
    finally { setExporting(false); }
  };

  const statusColors = (s) => {
    const c = getStatusColor(s);
    return `${c.bg} ${c.text} border ${c.border}`;
  };

  if (loading) return (
    <AdminLayout>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1,2,3,4].map(i => <div key={i} className="h-28 shimmer-bg rounded-2xl" />)}
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <Helmet><title>Admin Dashboard — Khanna Fabrics</title></Helmet>

      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl text-bark">Dashboard</h1>
        <Button onClick={handleExport} loading={exporting} variant="outline" size="sm">
          Export CSV
        </Button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard title="Total Revenue"  value={formatCurrency(stats?.totalRevenue || 0)} icon="💰" sub="All time" />
        <MetricCard title="Total Orders"   value={stats?.totalOrders   || 0} icon="📦" />
        <MetricCard title="Active Products" value={stats?.totalProducts || 0} icon="🧵" />
        <MetricCard title="Registered Users" value={stats?.totalUsers  || 0} icon="👥" />
      </div>

      {/* Revenue chart */}
      {sales.length > 0 && (
        <div className="bg-white rounded-2xl border-hairline p-6 mb-8">
          <h2 className="font-body font-semibold text-bark mb-6">Revenue — Last 30 Days</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={sales} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8DECE" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#A89080', fontFamily: 'DM Sans' }} />
              <YAxis tick={{ fontSize: 11, fill: '#A89080', fontFamily: 'DM Sans' }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ fontFamily: 'DM Sans', fontSize: 12, borderRadius: 8, border: '1px solid #E8DECE' }} />
              <Line type="monotone" dataKey="revenue" stroke="#8B4513" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#8B4513' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent orders */}
      <div className="bg-white rounded-2xl border-hairline overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="font-body font-semibold text-bark">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead className="bg-cream-dark">
              <tr>
                {['Order #', 'Date', 'Customer', 'Total', 'Status'].map(h => (
                  <th key={h} className="text-left text-label text-bark-light px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.slice(0, 10).map(order => (
                <tr key={order._id} className="hover:bg-cream transition-colors">
                  <td className="px-5 py-4 font-medium text-bark">{order.orderNumber}</td>
                  <td className="px-5 py-4 text-bark-light">{formatDate(order.createdAt)}</td>
                  <td className="px-5 py-4 text-bark">{order.user?.fullName || '—'}</td>
                  <td className="px-5 py-4 font-medium">{formatCurrency(order.totalAmount)}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
