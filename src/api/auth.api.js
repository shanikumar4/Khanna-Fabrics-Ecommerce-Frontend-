import api from './axiosInstance';

/** POST /api/auth/register */
export const registerUser = (data) => api.post('/auth/register', data).then(r => r.data);

/** POST /api/auth/login */
export const loginUser = (data) => api.post('/auth/login', data).then(r => r.data);

/** GET /api/auth/profile */
export const getProfile = () => api.get('/auth/profile').then(r => r.data);

/** PUT /api/auth/profile */
export const updateProfile = (data) => api.put('/auth/profile', data).then(r => r.data);

/** PUT /api/auth/change-password */
export const changePassword = (data) => api.put('/auth/change-password', data).then(r => r.data);

/** GET /api/auth/admin/users (admin) */
export const getAllUsers = () => api.get('/auth/admin/users').then(r => r.data);

/** DELETE /api/auth/admin/user/:id (admin) */
export const deleteUser = (id) => api.delete(`/auth/admin/user/${id}`).then(r => r.data);
