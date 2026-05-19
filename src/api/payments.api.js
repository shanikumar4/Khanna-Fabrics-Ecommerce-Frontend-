import api from './axiosInstance';

/**
 * POST /api/payments/create-order
 * @param {{ amount: number, currency?: string }} body
 */
export const createPaymentOrder = (body) =>
  api.post('/payments/create-order', body).then(r => r.data);

/**
 * POST /api/payments/verify
 * @param {{ razorpay_order_id, razorpay_payment_id, razorpay_signature, shippingAddress, items, totalAmount }} body
 */
export const verifyPayment = (body) =>
  api.post('/payments/verify', body).then(r => r.data);
