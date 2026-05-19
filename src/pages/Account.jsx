import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { getMyOrders, cancelOrder } from '../api/orders.api';
import { getAllProducts } from '../api/products.api';
import { updateProfile, changePassword, getProfile } from '../api/auth.api';
import ProductCard from '../components/product/ProductCard';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate } from '../utils/formatDate';
import toast from 'react-hot-toast';
import { EyeIcon, EyeSlashIcon, XMarkIcon, PlusIcon, HeartIcon } from '@heroicons/react/24/outline';

/* ── Animation Variants ── */
const panelVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12, transition: { duration: 0.15 } },
};
const panelTransition = { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] };

/* ── Helper Components ── */
const SidebarItem = ({ label, tabId, currentTab, onClick }) => {
  const isActive = currentTab === tabId;
  return (
    <button
      onClick={() => onClick(tabId)}
      className={`block w-full text-left py-2 px-0 font-body text-[14px] transition-all duration-150
        ${isActive 
          ? 'text-terracotta font-semibold border-l-2 border-terracotta pl-3' 
          : 'text-bark font-normal hover:text-terracotta hover:pl-1'}`}
    >
      {label}
    </button>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TAB: PROFILE
   ══════════════════════════════════════════════════════════════════ */
const TabProfile = ({ user, updateUserState }) => {
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    fullName: '', mobile: '', email: '', gender: '', dob: '', location: ''
  });

  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName || '',
        mobile: user.mobile || '',
        email: user.email || '',
        gender: user.gender || '',
        dob: user.dob ? user.dob.split('T')[0] : '', // format yyyy-mm-dd
        location: user.location || ''
      });
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await updateProfile(form);
      updateUserState(res.user || res.data || form);
      toast.success('Profile updated successfully');
      setEditMode(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const InfoRow = ({ label, value }) => (
    <div className="flex justify-between items-start py-[14px] border-b border-[#F5EFE7]">
      <span className="font-body text-[14px] font-normal text-bark-medium min-w-[200px]">{label}</span>
      <span className={`font-body text-[14px] text-right ${value ? 'font-medium text-bark' : 'font-normal text-[#A89080]'}`}>
        {value || '— not added —'}
      </span>
    </div>
  );

  return (
    <div>
      <h2 className="font-display text-[22px] font-semibold text-bark border-b border-border pb-4 mb-6">
        Profile Details
      </h2>
      
      {!editMode ? (
        <div className="space-y-1">
          <InfoRow label="Full Name" value={user?.fullName} />
          <InfoRow label="Mobile Number" value={user?.mobile} />
          <InfoRow label="Email ID" value={user?.email} />
          <InfoRow label="Gender" value={user?.gender} />
          <InfoRow label="Date of Birth" value={user?.dob ? formatDate(user.dob) : null} />
          <InfoRow label="Location" value={user?.location} />
          
          <div className="mt-8">
            <button
              onClick={() => setEditMode(true)}
              className="w-full h-[48px] bg-terracotta text-white font-body text-[13px] font-bold uppercase tracking-[0.1em] rounded flex items-center justify-center hover:bg-terracotta-light transition-colors duration-200"
            >
              Edit Profile
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block font-body text-[12px] text-bark-medium mb-1">Full Name</label>
            <input type="text" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="w-full h-[44px] border border-border rounded px-[14px] font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors" />
          </div>
          <div>
            <label className="block font-body text-[12px] text-bark-medium mb-1">Mobile Number</label>
            <input type="text" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} className="w-full h-[44px] border border-border rounded px-[14px] font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors" />
          </div>
          <div>
            <label className="block font-body text-[12px] text-bark-medium mb-1">Email ID</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full h-[44px] border border-border rounded px-[14px] font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors" />
          </div>
          <div>
            <label className="block font-body text-[12px] text-bark-medium mb-1">Gender</label>
            <select value={form.gender} onChange={e => setForm({...form, gender: e.target.value})} className="w-full h-[44px] border border-border rounded px-[14px] font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors bg-white">
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
          <div>
            <label className="block font-body text-[12px] text-bark-medium mb-1">Date of Birth</label>
            <input type="date" value={form.dob} onChange={e => setForm({...form, dob: e.target.value})} className="w-full h-[44px] border border-border rounded px-[14px] font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors" />
          </div>
          <div>
            <label className="block font-body text-[12px] text-bark-medium mb-1">Location (City)</label>
            <input type="text" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="w-full h-[44px] border border-border rounded px-[14px] font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors" />
          </div>

          <div className="pt-4 space-y-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full h-[48px] bg-terracotta text-white font-body text-[13px] font-bold uppercase tracking-[0.1em] rounded flex items-center justify-center hover:bg-terracotta-light transition-colors duration-200 disabled:opacity-70"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={() => setEditMode(false)}
              disabled={saving}
              className="w-full h-[48px] bg-transparent border border-border text-bark-medium font-body text-[14px] rounded flex items-center justify-center hover:border-terracotta hover:text-terracotta transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TAB: OVERVIEW
   ══════════════════════════════════════════════════════════════════ */
const TabOverview = ({ user, setTab }) => {
  const [orders, setOrders] = useState([]);
  const { wishlist } = useWishlist();

  useEffect(() => {
    getMyOrders().then(res => setOrders(res.data || res.orders || [])).catch(() => {});
  }, []);

  return (
    <div>
      <div className="bg-[#F5EFE7] rounded-lg p-6 mb-8">
        <h2 className="font-display text-[28px] font-semibold text-bark leading-tight">
          Hello, {user?.fullName || 'Guest'}
        </h2>
        {user?.createdAt && (
          <p className="font-body text-[13px] text-bark-medium mt-1">
            Member since {formatDate(user.createdAt)}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="border border-border rounded-lg p-5 text-center">
          <p className="font-display text-[32px] text-terracotta leading-none">{orders.length}</p>
          <p className="font-body text-[12px] uppercase tracking-wider text-bark-medium mt-2">Total Orders</p>
        </div>
        <div className="border border-border rounded-lg p-5 text-center">
          <p className="font-display text-[32px] text-terracotta leading-none">{wishlist.length}</p>
          <p className="font-body text-[12px] uppercase tracking-wider text-bark-medium mt-2">Wishlist Items</p>
        </div>
        <div className="border border-border rounded-lg p-5 text-center">
          <p className="font-display text-[32px] text-terracotta leading-none">0</p>
          <p className="font-body text-[12px] uppercase tracking-wider text-bark-medium mt-2">Saved Addresses</p>
        </div>
      </div>

      <div>
        <h3 className="font-body text-[13px] uppercase tracking-wider text-[#A89080] mb-4">Recent Orders</h3>
        {orders.length === 0 ? (
          <p className="font-body text-[14px] text-bark-medium">No recent orders found.</p>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 3).map(order => (
              <div key={order._id} className="flex items-center justify-between border border-border rounded-lg p-4 bg-white">
                <div>
                  <p className="font-body text-[14px] font-medium text-bark">{order.orderNumber}</p>
                  <p className="font-body text-[12px] text-bark-medium mt-0.5">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="font-body text-[14px] font-semibold text-bark">{formatCurrency(order.totalAmount)}</p>
                  <p className="font-body text-[12px] text-bark-medium mt-0.5">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => setTab('orders')} className="font-body text-[14px] text-terracotta font-medium hover:underline mt-4 block">
          View All Orders &rarr;
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TAB: ORDERS
   ══════════════════════════════════════════════════════════════════ */
const OrderTracker = ({ status }) => {
  const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const activeIdx = status === 'Cancelled' ? -1 : steps.indexOf(status);

  if (status === 'Cancelled') return null;

  return (
    <div className="flex items-center mt-4 px-2">
      {steps.map((s, i) => {
        const isCompleted = i < activeIdx;
        const isCurrent = i === activeIdx;
        const isPending = i > activeIdx;

        return (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="relative flex flex-col items-center">
              <div className={`w-3 h-3 rounded-full z-10 
                ${isCompleted || isCurrent ? 'bg-terracotta' : 'bg-white border-2 border-border'}
              `}>
                {isCurrent && (
                  <div className="absolute inset-0 rounded-full border-2 border-terracotta animate-ping opacity-75" />
                )}
              </div>
              <p className="absolute top-5 font-body text-[10px] text-bark-medium whitespace-nowrap">{s}</p>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-[2px] -ml-1 -mr-1 
                ${isCompleted ? 'bg-terracotta' : 'bg-border'}
              `} />
            )}
          </div>
        );
      })}
    </div>
  );
};

const TabOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getMyOrders().then(res => setOrders(res.data || res.orders || [])).finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelOrder(id);
      setOrders(orders.map(o => o._id === id ? { ...o, status: 'Cancelled' } : o));
      toast.success('Order cancelled');
    } catch (err) {
      toast.error('Could not cancel order');
    }
  };

  const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);
  const pills = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const getStatusBadge = (status) => {
    const map = {
      Pending: 'bg-[#FFF8E7] text-[#C4922A] border-[#C4922A]',
      Processing: 'bg-[#E8F0FE] text-[#1a73e8] border-[#1a73e8]',
      Shipped: 'bg-[#E8F5E9] text-[#2E7D32] border-[#2E7D32]',
      Delivered: 'bg-[#F5EFE7] text-terracotta border-terracotta',
      Cancelled: 'bg-[#FEE8E8] text-[#C0392B] border-[#C0392B]',
    };
    return map[status] || map.Pending;
  };

  return (
    <div>
      <h2 className="font-display text-[22px] font-semibold text-bark border-b border-border pb-4 mb-6">
        Orders & Returns
      </h2>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {pills.map(p => (
          <button
            key={p}
            onClick={() => setFilter(p)}
            className={`px-4 py-1.5 rounded-full font-body text-[12px] transition-colors border
              ${filter === p ? 'bg-terracotta border-terracotta text-white' : 'border-border text-bark-medium hover:border-terracotta'}`}
          >
            {p}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1,2].map(i => <div key={i} className="h-[120px] bg-border/30 animate-pulse rounded-lg" />)}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto text-border mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p className="font-display text-[20px] text-bark mb-1">No orders yet</p>
          <p className="font-body text-[14px] text-bark-medium mb-6">Start shopping and your orders will appear here</p>
          <Link to="/products" className="inline-flex h-[48px] px-8 bg-terracotta text-white font-body text-[13px] font-bold uppercase tracking-[0.1em] rounded items-center justify-center hover:bg-terracotta-light transition-colors">
            Explore Collections &rarr;
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map(order => (
            <div key={order._id} className="border border-border rounded-lg p-5 bg-white grid grid-cols-1 md:grid-cols-[1fr_200px] gap-4">
              <div className="flex">
                <div className="w-[64px] h-[80px] bg-cream rounded overflow-hidden mr-4 shrink-0">
                  {order.items?.[0]?.product?.images?.[0] && (
                    <img src={order.items[0].product.images[0].url} alt="product" className="w-full h-full object-cover" />
                  )}
                </div>
                <div>
                  <p className="font-body text-[14px] font-medium text-bark line-clamp-1">
                    {order.items?.length > 1 
                      ? `${order.items[0].product?.name || 'Item'} + ${order.items.length - 1} more` 
                      : order.items?.[0]?.product?.name || 'Product'}
                  </p>
                  <p className="font-body text-[12px] text-bark-medium mt-1">
                    {order.items?.length} items · {formatCurrency(order.totalAmount)}
                  </p>
                  <p className="font-body text-[11px] text-[#A89080] mt-1">
                    Order #{order.orderNumber} · {formatDate(order.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <span className={`px-2 py-0.5 rounded-full font-body text-[11px] uppercase tracking-wider border ${getStatusBadge(order.status)}`}>
                  {order.status}
                </span>
                
                <div className="w-full mb-2 mt-4"><OrderTracker status={order.status} /></div>

                <div className="flex gap-3 mt-4">
                  {(order.status === 'Pending' || order.status === 'Processing') && (
                    <button onClick={() => handleCancel(order._id)} className="font-body text-[12px] text-[#A89080] hover:text-[#C0392B] transition-colors">
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TAB: PASSWORD
   ══════════════════════════════════════════════════════════════════ */
const TabPassword = () => {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [show, setShow] = useState({ current: false, new: false, confirm: false });
  const [loading, setLoading] = useState(false);

  const calculateStrength = (pw) => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8) score += 1;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
    if (/\d/.test(pw)) score += 1;
    if (/[^A-Za-z0-9]/.test(pw)) score += 1;
    return score;
  };

  const strength = calculateStrength(form.newPassword);
  const strengthLabels = ['Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-[#E8DECE]', 'bg-[#C0392B]', 'bg-[#F39C12]', 'bg-[#C4922A]', 'bg-[#4A7C59]'];
  const currentLevel = strength === 0 ? 0 : strength;

  const handleSubmit = async () => {
    if (form.newPassword !== form.confirm) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.newPassword.length < 8) {
      toast.error('Minimum 8 characters required');
      return;
    }
    setLoading(true);
    try {
      await changePassword({ currentPassword: form.currentPassword, newPassword: form.newPassword });
      toast.success('Password updated successfully');
      setForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, keyName, placeholder }) => (
    <div>
      <label className="block font-body text-[12px] text-bark-medium mb-1">{label}</label>
      <div className="relative">
        <input 
          type={show[keyName] ? 'text' : 'password'} 
          value={form[keyName]} 
          onChange={e => setForm({...form, [keyName]: e.target.value})}
          placeholder={placeholder}
          className="w-full h-[44px] border border-border rounded pl-[14px] pr-10 font-body text-[14px] text-bark focus:border-terracotta focus:outline-none transition-colors" 
        />
        <button 
          type="button" 
          onClick={() => setShow({...show, [keyName]: !show[keyName]})}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-bark-medium hover:text-bark"
        >
          {show[keyName] ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-md">
      <h2 className="font-display text-[22px] font-semibold text-bark border-b border-border pb-4 mb-6">
        Change Password
      </h2>
      
      <div className="space-y-5">
        <InputField label="Current Password" keyName="currentPassword" />
        
        <div>
          <InputField label="New Password" keyName="newPassword" />
          {/* Strength Indicator */}
          <div className="mt-2 flex gap-1 h-1">
            {[1,2,3,4].map(level => (
              <div key={level} className={`flex-1 rounded-full transition-colors duration-300 ${level <= currentLevel ? strengthColors[currentLevel] : 'bg-[#E8DECE]'}`} />
            ))}
          </div>
          <p className="font-body text-[11px] text-bark-medium mt-1">
            {form.newPassword ? strengthLabels[currentLevel] : 'Minimum 8 characters'}
          </p>
        </div>

        <div>
          <InputField label="Confirm Password" keyName="confirm" />
          {form.confirm && form.confirm !== form.newPassword && (
            <p className="font-body text-[12px] text-[#C0392B] mt-1">Passwords do not match</p>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || form.newPassword !== form.confirm || form.newPassword.length < 8}
          className="w-full h-[48px] mt-4 bg-terracotta text-white font-body text-[13px] font-bold uppercase tracking-[0.1em] rounded flex items-center justify-center hover:bg-terracotta-light transition-colors duration-200 disabled:opacity-70"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TAB: WISHLIST
   ══════════════════════════════════════════════════════════════════ */
const TabWishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wishlist.length > 0) {
      getAllProducts({ ids: wishlist.join(',') })
        .then(res => setProducts(res.products || res.data || []))
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [wishlist]);

  return (
    <div>
      <div className="border-b border-border pb-4 mb-6">
        <h2 className="font-display text-[22px] font-semibold text-bark">My Wishlist</h2>
        <p className="font-body text-[13px] text-bark-medium mt-1">{wishlist.length} items saved</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="aspect-[4/5] bg-border/30 animate-pulse rounded-lg" />)}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <HeartIcon className="w-16 h-16 mx-auto text-border mb-4" strokeWidth={1} />
          <p className="font-display text-[20px] text-bark mb-1">Your wishlist is empty</p>
          <p className="font-body text-[14px] text-bark-medium mb-6">Save pieces you love and find them here</p>
          <Link to="/products" className="inline-flex h-[48px] px-8 bg-terracotta text-white font-body text-[13px] font-bold uppercase tracking-[0.1em] rounded items-center justify-center hover:bg-terracotta-light transition-colors">
            Browse Collections &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {products.map(p => (
            <div key={p._id} className="relative group">
              <ProductCard product={p} />
              <button 
                onClick={(e) => { e.preventDefault(); removeFromWishlist(p._id); }}
                className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-bark hover:text-[#C0392B] transition-colors shadow-sm"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   TAB: ADDRESSES
   ══════════════════════════════════════════════════════════════════ */
const TabAddresses = () => {
  return (
    <div>
      <h2 className="font-display text-[22px] font-semibold text-bark border-b border-border pb-4 mb-6">
        Saved Addresses
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Placeholder for Add New */}
        <button className="flex flex-col items-center justify-center h-full min-h-[160px] border border-dashed border-border rounded-lg bg-transparent hover:border-terracotta hover:text-terracotta transition-colors text-bark-medium group">
          <PlusIcon className="w-6 h-6 mb-2 group-hover:text-terracotta" />
          <span className="font-body text-[14px] group-hover:text-terracotta">Add New Address</span>
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export default function Account() {
  const { user, isLoggedIn, logout, updateUserState } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [hydrated, setHydrated] = useState(false);

  // Parse active tab from URL query params
  const activeTab = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('tab') || 'overview';
  }, [location.search]);

  // Route Guard & Hydration
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login', { replace: true });
      return;
    }
    // Hydrate latest user profile
    getProfile()
      .then(res => {
        const userData = res?.data ?? res?.user ?? res;
        updateUserState(userData);
      })
      .catch(() => {})
      .finally(() => setHydrated(true));
  }, [isLoggedIn, navigate, updateUserState]);

  const handleTabChange = (tabId) => {
    if (tabId === 'overview') navigate('/account');
    else navigate(`/account?tab=${tabId}`);
  };

  if (!isLoggedIn || !hydrated) {
    return (
      <MainLayout>
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-terracotta border-t-transparent rounded-full animate-spin" />
        </div>
      </MainLayout>
    );
  }

  // Map of tab contents
  const TabContent = {
    overview: <TabOverview user={user} setTab={handleTabChange} />,
    profile: <TabProfile user={user} updateUserState={updateUserState} />,
    orders: <TabOrders />,
    wishlist: <TabWishlist />,
    password: <TabPassword />,
    addresses: <TabAddresses />
  }[activeTab] || <TabOverview user={user} setTab={handleTabChange} />;

  return (
    <MainLayout>
      <Helmet><title>My Account — Khanna Fabrics</title></Helmet>
      
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12">
        
        {/* ── LEFT SIDEBAR ── */}
        <aside className="md:sticky md:top-24 h-fit">
          <div className="mb-4">
            <h1 className="font-display text-[26px] font-semibold text-bark leading-none">Account</h1>
            <p className="font-body text-[14px] text-bark-medium mt-1.5">{user?.fullName}</p>
          </div>
          <div className="border-b border-border mb-6 hidden md:block" />

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <SidebarItem label="Overview" tabId="overview" currentTab={activeTab} onClick={handleTabChange} />

            <p className="font-body text-[10px] uppercase tracking-widest text-[#A89080] mt-6 mb-2">Orders</p>
            <SidebarItem label="Orders & Returns" tabId="orders" currentTab={activeTab} onClick={handleTabChange} />

            <p className="font-body text-[10px] uppercase tracking-widest text-[#A89080] mt-6 mb-2">My Wardrobe</p>
            <SidebarItem label="Wishlist" tabId="wishlist" currentTab={activeTab} onClick={handleTabChange} />
            <SidebarItem label="Saved Addresses" tabId="addresses" currentTab={activeTab} onClick={handleTabChange} />

            <p className="font-body text-[10px] uppercase tracking-widest text-[#A89080] mt-6 mb-2">Account</p>
            <SidebarItem label="Profile" tabId="profile" currentTab={activeTab} onClick={handleTabChange} />
            <SidebarItem label="Change Password" tabId="password" currentTab={activeTab} onClick={handleTabChange} />

            <p className="font-body text-[10px] uppercase tracking-widest text-[#A89080] mt-6 mb-2">Legal</p>
            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="block w-full text-left py-2 font-body text-[14px] text-bark hover:text-terracotta hover:pl-1 transition-all duration-150">Privacy Policy</a>
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="block w-full text-left py-2 font-body text-[14px] text-bark hover:text-terracotta hover:pl-1 transition-all duration-150">Terms of Use</a>

            <div className="border-b border-border my-4" />
            <button 
              className="block w-full text-left py-2 font-body text-[14px] text-[#A89080] hover:text-[#C0392B] transition-colors"
              onClick={() => {
                if(window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
                  // implement delete account API logic
                }
              }}
            >
              Delete Account
            </button>
          </nav>

          {/* Mobile Tab Strip */}
          <nav className="md:hidden flex overflow-x-auto no-scrollbar border-b border-border mt-4 gap-4">
            {['overview', 'orders', 'wishlist', 'addresses', 'profile', 'password'].map(t => (
              <button
                key={t}
                onClick={() => handleTabChange(t)}
                className={`pb-3 font-body text-[14px] whitespace-nowrap transition-colors border-b-2
                  ${activeTab === t ? 'text-terracotta font-semibold border-terracotta' : 'text-bark-medium border-transparent'}`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </nav>
        </aside>

        {/* ── RIGHT CONTENT PANEL ── */}
        <section className="bg-cream border border-border rounded-lg p-5 md:p-[36px_40px] min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={panelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={panelTransition}
            >
              {TabContent}
            </motion.div>
          </AnimatePresence>
        </section>
        
      </div>
    </MainLayout>
  );
}
