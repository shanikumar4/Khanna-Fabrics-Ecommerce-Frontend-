import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../layouts/AdminLayout';
import { getAllOrders, updateOrderStatus } from '../../api/orders.api';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import getStatusColor from '../../utils/getStatusColor';
import { ORDER_STATUSES } from '../../config/constants';
import toast from 'react-hot-toast';

const OrdersAdmin = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    getAllOrders({ limit: 100 })
      .then(d => setOrders(d.orders || d || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
      toast.success(`Order marked as ${status}`);
    } catch { toast.error('Status update failed'); }
  };

  const filtered = orders.filter(o => {
    const matchesSearch = !search || o.orderNumber?.includes(search) || o.user?.fullName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !filterStatus || o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusColors = (s) => {
    const c = getStatusColor(s);
    return `${c.bg} ${c.text}`;
  };

  return (
    <AdminLayout>
      <Helmet><title>Orders — Admin · Khanna Fabrics</title></Helmet>
      <h1 className="font-display text-3xl text-bark mb-6">Orders</h1>

      <div className="flex gap-3 mb-6 flex-wrap">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search order # or customer…"
          className="border border-border rounded-lg px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-terracotta/30 w-64"
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="border border-border rounded-lg px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-terracotta/30"
        >
          <option value="">All Statuses</option>
          {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-2xl border-hairline overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead className="bg-cream-dark">
              <tr>
                {['Order #', 'Date', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Update'].map(h => (
                  <th key={h} className="text-left text-label text-bark-light px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i}><td colSpan={8} className="px-5 py-4"><div className="h-4 shimmer-bg rounded" /></td></tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-12 text-bark-light">No orders found</td></tr>
              ) : filtered.map(order => {
                const c = getStatusColor(order.status);
                return (
                  <tr key={order._id} className="hover:bg-cream transition-colors">
                    <td className="px-5 py-4 font-medium text-bark">{order.orderNumber}</td>
                    <td className="px-5 py-4 text-bark-light">{formatDate(order.createdAt)}</td>
                    <td className="px-5 py-4 text-bark">{order.user?.fullName || '—'}</td>
                    <td className="px-5 py-4 text-bark-light">{order.items?.length}</td>
                    <td className="px-5 py-4 font-medium">{formatCurrency(order.totalAmount)}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${c.bg} ${c.text} ${c.border}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                        <select
                          value={order.status}
                          onChange={e => handleStatusChange(order._id, e.target.value)}
                          className="border border-border rounded px-2 py-1.5 text-xs font-body focus:outline-none"
                        >
                          {ORDER_STATUSES.filter(s => s !== 'Cancelled').map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default OrdersAdmin;
