import api from './axiosInstance';

/** GET /api/orders/my */
export const getMyOrders = () => api.get('/orders/my').then(r => r.data);

/** GET /api/orders (admin) */
export const getAllOrders = (params = {}) =>
  api.get('/orders', { params }).then(r => r.data);

/** PUT /api/orders/:id/status (admin) */
export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, { status }).then(r => r.data);

/** PUT /api/orders/:id/cancel */
export const cancelOrder = (id) =>
  api.put(`/orders/${id}/cancel`).then(r => r.data);
