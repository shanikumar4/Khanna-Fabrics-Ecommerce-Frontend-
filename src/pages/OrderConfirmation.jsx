import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';

const OrderConfirmation = () => {
  const { orderNumber } = useParams();

  return (
    <MainLayout>
      <Helmet><title>Order Confirmed — Khanna Fabrics</title></Helmet>
      <div className="container-site py-24 max-w-xl mx-auto text-center">
        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-12 h-12 text-success"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          >
            <motion.path d="M5 13l4 4L19 7" />
          </motion.svg>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h1 className="font-display text-4xl text-bark mb-3">Order Confirmed!</h1>
          <p className="text-bark-medium font-body mb-2">
            Thank you for shopping with Khanna Fabrics
          </p>
          {orderNumber && (
            <p className="text-sm text-bark-light font-body mb-8">
              Order Number: <span className="font-semibold text-bark">{orderNumber}</span>
            </p>
          )}
          <div className="bg-cream-dark rounded-2xl p-6 mb-8 text-sm font-body text-bark-medium space-y-2">
            <p>📦 Your order is being prepared with care</p>
            <p>🚚 Estimated delivery: 3–5 business days</p>
            <p>✉️ Confirmation details sent to your email</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/account?tab=orders" className="btn-base px-6 py-3 border border-terracotta text-terracotta rounded-lg text-sm font-medium">
              Track My Order
            </Link>
            <Link to="/products" className="btn-base px-6 py-3 bg-terracotta text-white rounded-lg text-sm font-medium">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default OrderConfirmation;
