import api from './axiosInstance';

/** GET /api/cart */
export const getCart = () => api.get('/cart').then(r => r.data);

/** POST /api/cart  { productId, quantity } */
export const addToCart = (productId, quantity = 1) =>
  api.post('/cart', { productId, quantity }).then(r => r.data);

/** PUT /api/cart  { productId, quantity } */
export const updateCartItem = (productId, quantity) =>
  api.put('/cart', { productId, quantity }).then(r => r.data);

/** DELETE /api/cart/:productId */
export const removeFromCart = (productId) =>
  api.delete(`/cart/${productId}`).then(r => r.data);
