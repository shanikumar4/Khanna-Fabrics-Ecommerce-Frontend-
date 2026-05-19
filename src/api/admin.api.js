import api from './axiosInstance';

/** GET /api/admin/dashboard */
export const getDashboardStats = () =>
  api.get('/admin/dashboard').then(r => r.data);

/** GET /api/admin/sales-report */
export const getSalesReport = () =>
  api.get('/admin/sales-report').then(r => r.data);

/** GET /api/admin/inventory */
export const getInventoryStats = () =>
  api.get('/admin/inventory').then(r => r.data);

/** GET /api/admin/users */
export const getUserStats = () =>
  api.get('/admin/users').then(r => r.data);

/** GET /api/admin/export-orders (triggers CSV download) */
export const exportOrdersCSV = async () => {
  const response = await api.get('/admin/export-orders', { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const a = document.createElement('a');
  a.href = url;
  a.download = `khanna-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};
