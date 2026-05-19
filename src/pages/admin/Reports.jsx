import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import AdminLayout from '../../layouts/AdminLayout';
import { getSalesReport, getInventoryStats, exportOrdersCSV } from '../../api/admin.api';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const Reports = () => {
  const [sales, setSales]       = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    Promise.all([getSalesReport(), getInventoryStats()])
      .then(([s, inv]) => {
        setSales(s.salesData || s.data || []);
        setInventory(inv.inventory || inv.data || []);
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

  return (
    <AdminLayout>
      <Helmet><title>Reports — Admin · Khanna Fabrics</title></Helmet>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl text-bark">Reports</h1>
        <Button onClick={handleExport} loading={exporting} variant="outline" size="sm">Export Orders CSV</Button>
      </div>

      {sales.length > 0 && (
        <div className="bg-white rounded-2xl border-hairline p-6 mb-6">
          <h2 className="font-body font-semibold text-bark mb-6">Sales by Day</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={sales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8DECE" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#A89080', fontFamily: 'DM Sans' }} />
              <YAxis tick={{ fontSize: 11, fill: '#A89080', fontFamily: 'DM Sans' }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => formatCurrency(v)} contentStyle={{ fontFamily: 'DM Sans', fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="revenue" fill="#C4922A" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {inventory.length > 0 && (
        <div className="bg-white rounded-2xl border-hairline overflow-hidden">
          <div className="p-6 border-b border-border"><h2 className="font-body font-semibold text-bark">Inventory Status</h2></div>
          <table className="w-full text-sm font-body">
            <thead className="bg-cream-dark">
              <tr>{['Product','Category','Stock','Value'].map(h => (
                <th key={h} className="text-left text-label text-bark-light px-5 py-3">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventory.map((item, i) => (
                <tr key={i} className="hover:bg-cream transition-colors">
                  <td className="px-5 py-4 font-medium text-bark">{item.name}</td>
                  <td className="px-5 py-4 text-bark-light">{item.category}</td>
                  <td className="px-5 py-4"><span className={item.stock < 5 ? 'text-danger font-semibold' : 'text-bark'}>{item.stock}</span></td>
                  <td className="px-5 py-4 font-medium">{formatCurrency((item.stock || 0) * (item.price || 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
};

export default Reports;
