import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createPaymentOrder, verifyPayment } from '../api/payments.api';
import { formatCurrency } from '../utils/formatCurrency';
import { validateAddress } from '../utils/validators';
import { RAZORPAY_KEY } from '../config/constants';
import toast from 'react-hot-toast';

const STEPS = ['Delivery Address', 'Review Order', 'Payment'];

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra',
  'Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
  'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
];

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

const Checkout = () => {
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ fullName: '', phone: '', addressLine: '', city: '', state: '', postalCode: '', country: 'India' });
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);

  const { items, subtotal, delivery, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddressChange = (e) => {
    setAddress(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleAddressNext = () => {
    const errs = validateAddress(address);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep(1);
  };

  const handlePayment = async () => {
    setPaying(true);
    try {
      const loaded = await loadRazorpay();
      if (!loaded) { toast.error('Payment gateway failed to load. Please try again.'); return; }

      const { order } = await createPaymentOrder({ amount: total, currency: 'INR' });

      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: 'Khanna Fabrics',
        description: 'Premium Women\'s Ethnic Wear',
        order_id: order.id,
        prefill: {
          name:  user?.fullName || address.fullName,
          email: user?.email   || '',
          contact: address.phone,
        },
        theme: { color: '#8B4513' },
        handler: async (response) => {
          try {
            const result = await verifyPayment({
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
              shippingAddress: address,
              items: items.map(i => ({
                product:  i.productId || i.product?._id,
                name:     i.name || i.product?.name,
                price:    i.price || i.product?.price,
                quantity: i.quantity,
              })),
              totalAmount: total,
            });
            clearCart();
            navigate(`/orders/confirmation/${result.order?.orderNumber || result.orderNumber}`);
          } catch {
            toast.error('Payment verification failed. Please contact support.');
          }
        },
        modal: {
          ondismiss: () => toast('Payment cancelled.'),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setPaying(false);
    }
  };

  return (
    <MainLayout>
      <Helmet><title>Checkout — Khanna Fabrics</title></Helmet>
      <div className="container-site py-12 max-w-3xl">
        {/* Step indicator */}
        <div className="flex items-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center gap-2 ${i <= step ? 'text-terracotta' : 'text-bark-light'}`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-body font-semibold border-2 ${i <= step ? 'bg-terracotta border-terracotta text-white' : 'border-border'}`}>
                  {i + 1}
                </span>
                <span className="text-sm font-body font-medium hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 ${i < step ? 'bg-terracotta' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 0: Address */}
        {step === 0 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="font-display text-3xl text-bark mb-8">Delivery Address</h1>
            <div className="bg-white rounded-2xl border-hairline p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label="Full Name" name="fullName" value={address.fullName} onChange={handleAddressChange} error={errors.fullName} placeholder="Priya Sharma" />
                <Input label="Mobile Number" name="phone" value={address.phone} onChange={handleAddressChange} error={errors.phone} placeholder="9876543210" />
              </div>
              <Input label="Address" name="addressLine" value={address.addressLine} onChange={handleAddressChange} error={errors.addressLine} placeholder="House No, Street, Area" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Input label="City" name="city" value={address.city} onChange={handleAddressChange} error={errors.city} />
                <div className="flex flex-col gap-1.5">
                  <label className="text-label text-bark-medium">State</label>
                  <select name="state" value={address.state} onChange={handleAddressChange}
                    className="w-full border border-border rounded-lg px-4 py-3 text-sm font-body text-bark focus:outline-none focus:ring-2 focus:ring-terracotta/30">
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <p className="text-xs text-danger">{errors.state}</p>}
                </div>
                <Input label="PIN Code" name="postalCode" value={address.postalCode} onChange={handleAddressChange} error={errors.postalCode} placeholder="110001" maxLength={6} />
              </div>
              <Button onClick={handleAddressNext} size="full">Continue to Review →</Button>
            </div>
          </motion.div>
        )}

        {/* Step 1: Review */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="font-display text-3xl text-bark mb-8">Review Your Order</h1>
            <div className="bg-white rounded-2xl border-hairline p-6 space-y-4 mb-6">
              {items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm font-body">
                  <span className="text-bark">{item.name || item.product?.name} <span className="text-bark-light">×{item.quantity}</span></span>
                  <span className="font-medium">{formatCurrency((item.price || 0) * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t border-border pt-4 space-y-2 text-sm font-body">
                <div className="flex justify-between text-bark-medium"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                <div className="flex justify-between text-bark-medium"><span>Delivery</span><span className={delivery === 0 ? 'text-success' : ''}>{delivery === 0 ? 'FREE' : formatCurrency(delivery)}</span></div>
                <div className="flex justify-between font-semibold text-base text-bark border-t border-border pt-2"><span>Total</span><span>{formatCurrency(total)}</span></div>
              </div>
              <div className="bg-cream-dark rounded-xl p-4 text-sm font-body text-bark-medium">
                <p className="font-semibold text-bark mb-1">Delivering to:</p>
                <p>{address.fullName} · {address.phone}</p>
                <p>{address.addressLine}, {address.city}, {address.state} – {address.postalCode}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(0)} size="md">← Edit Address</Button>
              <Button onClick={() => setStep(2)} size="md" className="flex-1">Proceed to Payment →</Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center">
            <h1 className="font-display text-3xl text-bark mb-4">Complete Payment</h1>
            <p className="text-bark-medium font-body mb-8">You'll be redirected to Razorpay's secure payment gateway</p>
            <div className="bg-white rounded-2xl border-hairline p-8 mb-6">
              <p className="text-4xl font-display text-bark mb-2">{formatCurrency(total)}</p>
              <p className="text-sm text-bark-light font-body">UPI · Cards · NetBanking · Wallets</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setStep(1)} size="md">← Back</Button>
              <Button onClick={handlePayment} loading={paying} size="lg" className="min-w-[200px]">
                Pay Securely
              </Button>
            </div>
            <p className="text-xs text-bark-light mt-4 font-body">🔒 Secured by Razorpay · 256-bit encryption</p>
          </motion.div>
        )}
      </div>
    </MainLayout>
  );
};

export default Checkout;
