import api from './axiosInstance';

/**
 * GET /api/products
 * @param {Object} params - { category, search, minPrice, maxPrice, sort, page, limit }
 */
export const getAllProducts = (params = {}) =>
  api.get('/products', { params }).then(r => r.data);

/**
 * GET /api/products/:id
 */
export const getProductById = (id) =>
  api.get(`/products/${id}`).then(r => r.data);

/**
 * POST /api/products  (admin — multipart/form-data)
 */
export const createProduct = (formData) =>
  api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data);

/**
 * PUT /api/products/:id  (admin — multipart/form-data)
 */
export const updateProduct = (id, formData) =>
  api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data);

/**
 * DELETE /api/products/:id  (admin)
 */
export const deleteProduct = (id) =>
  api.delete(`/products/${id}`).then(r => r.data);
