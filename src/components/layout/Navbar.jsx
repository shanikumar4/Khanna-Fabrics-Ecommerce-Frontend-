import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingBagIcon,
  UserIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import CartDrawer from '../cart/CartDrawer';
import MobileMenu from './MobileMenu';

/* ── Nav link definitions ────────────────────────────────── */
const navLinks = [
  { label: 'Collections',  to: '/products' },
  { label: 'New Arrivals', to: '/products?sort=newest', badge: 'NEW' },
  { label: 'Sale',         to: '/products?sale=true',  badge: 'SALE' },
  { label: 'About',        to: '/about' },
  { label: 'Our Store',    to: '/contact' },
];

/* ── Badge pill for NEW / SALE ───────────────────────────── */
const LinkBadge = ({ type }) => {
  const isNew  = type === 'NEW';
  const bg     = isNew ? '#E91E8C' : '#8B4513'; // pink for NEW, terracotta for SALE
  return (
    <span
      className="absolute text-white font-bold uppercase leading-none rounded-sm px-[3px] py-[1.5px]"
      aria-hidden="true"
      style={{ background: bg, top: '-6px', right: '-4px', fontSize: '9px' }}
    >
      {type}
    </span>
  );
};

/* ── Icon + label action button ─────────────────────────── */
const IconAction = ({ icon: Icon, label, badge, onClick, ariaLabel }) => (
  <button
    onClick={onClick}
    className="relative flex flex-col items-center gap-0.5 cursor-pointer
               text-bark-medium hover:text-bark transition-colors duration-150"
    aria-label={ariaLabel || label}
  >
    <span className="relative">
      <Icon className="w-[22px] h-[22px]" strokeWidth={1.5} />
      {badge > 0 && (
        <span
          className="absolute -top-1 -right-1.5 w-4 h-4 rounded-full
                     bg-terracotta text-white font-bold flex items-center justify-center
                     leading-none"
          style={{ fontSize: '10px' }}
        >
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </span>
    <span
      className="font-body font-semibold tracking-[0.02em] text-bark-medium"
      style={{ fontSize: '11px' }}
    >
      {label}
    </span>
  </button>
);

/* ── Dropdown Item ────────────────────────────────────────── */
const DropdownItem = ({ to, onClick, children }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block w-full text-left px-5 py-3 font-body text-[14px] font-normal text-bark bg-transparent hover:bg-[#F5EFE7] hover:text-terracotta hover:pl-6 transition-all duration-150"
  >
    {children}
  </Link>
);

/* ══════════════════════════════════════════════════════════ */
const Navbar = () => {
  const [scrolled,  setScrolled]  = useState(false);
  const [cartOpen,  setCartOpen]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [query,     setQuery]     = useState('');

  const { cartCount }           = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate                = useNavigate();
  const searchRef               = useRef(null);

  /* Profile Dropdown State */
  const [profileOpen, setProfileOpen] = useState(false);
  const closeTimer = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(closeTimer.current);
    setProfileOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setProfileOpen(false);
    }, 150);
  };

  /* scroll listener */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  /* Cleanup for close timer */
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  /* search submit */
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setQuery('');
      searchRef.current?.blur();
    }
  };

  return (
    <>
      {/* ══════════ HEADER ══════════ */}
      <header
        className="sticky top-0 z-50 w-full border-b border-border transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(253,250,246,0.96)' : '#FDFAF6',
          boxShadow: scrolled ? '0 1px 8px -2px rgba(26,18,8,0.10)' : 'none',
        }}
      >
        {/* ── DESKTOP NAV (lg+) ── */}
        <div className="hidden lg:flex items-center h-16 max-w-7xl mx-auto px-6 gap-12">

          {/* 1 ▸ Logo */}
          <Link to="/" className="shrink-0">
            <span className="font-accent text-xl font-medium tracking-wider text-bark">
              Khanna Fabrics
            </span>
          </Link>

          {/* 2 ▸ Nav Links */}
          <ul className="flex items-center gap-8">
            {navLinks.map(link => (
              <li key={link.to} className="relative">
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `relative inline-block text-sm font-bold uppercase tracking-wider
                     font-body py-1 border-b-2 transition-all duration-200
                     ${isActive
                       ? 'text-terracotta border-terracotta'
                       : 'text-bark-medium border-transparent hover:border-terracotta hover:text-bark'
                     }`
                  }
                >
                  {link.label}
                  {link.badge && <LinkBadge type={link.badge} />}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* 3 ▸ Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-[480px] relative"
          >
            <MagnifyingGlassIcon
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bark-medium pointer-events-none"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search for products, brands and more"
              className="w-full h-10 rounded-sm border border-border bg-[#F5F5F5]
                         pl-9 pr-4 text-sm font-body font-normal text-bark
                         placeholder:text-bark-light
                         focus:outline-none focus:border-terracotta
                         transition-colors duration-150"
            />
          </form>

          {/* 4 ▸ Icon Actions */}
          <div className="flex items-center gap-6 shrink-0">
            {/* Profile Action with Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <IconAction
                icon={UserIcon}
                label="Profile"
                onClick={() => navigate(isLoggedIn ? (isAdmin ? '/admin' : '/account') : '/login')}
                ariaLabel={isLoggedIn ? 'My account' : 'Login'}
              />

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute top-[calc(100%+8px)] right-[-128px] w-[280px] bg-cream border border-border rounded-lg shadow-[0_8px_32px_rgba(26,18,8,0.10)] p-0 overflow-hidden z-[100]"
                  >
                    {isLoggedIn ? (
                      <>
                        <div className="bg-[#F5EFE7] px-5 py-4 border-b border-border">
                          <Link to="/account" onClick={() => setProfileOpen(false)} className="block hover:underline">
                            <p className="font-display text-[18px] font-semibold text-bark">Hello, {user?.fullName?.split(' ')[0]}</p>
                          </Link>
                          {user?.mobile && (
                            <p className="font-body text-[12px] text-bark-medium mt-0.5">
                              {user.mobile}
                            </p>
                          )}
                        </div>
                        <div className="py-2 border-b border-border">
                          <DropdownItem to="/account?tab=orders" onClick={() => setProfileOpen(false)}>Orders</DropdownItem>
                          <DropdownItem to="/account?tab=wishlist" onClick={() => setProfileOpen(false)}>Wishlist</DropdownItem>
                          <DropdownItem to="/account?tab=addresses" onClick={() => setProfileOpen(false)}>Saved Addresses</DropdownItem>
                        </div>
                        <div className="py-2 border-b border-border">
                          <DropdownItem to="/account?tab=profile" onClick={() => setProfileOpen(false)}>Edit Profile</DropdownItem>
                          <DropdownItem to="/account?tab=password" onClick={() => setProfileOpen(false)}>Change Password</DropdownItem>
                        </div>
                        <div className="pt-2 pb-3">
                          <button 
                            onClick={() => { setProfileOpen(false); logout(); }}
                            className="block w-full text-left px-5 py-2.5 font-body text-[14px] text-[#A89080] bg-transparent hover:bg-[#FDF0F0] hover:text-[#C0392B] hover:pl-6 transition-all duration-150"
                          >
                            Logout
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="bg-[#F5EFE7] px-5 py-4 border-b border-border">
                          <p className="font-display text-[18px] font-semibold text-bark leading-snug">Welcome to<br/>Khanna Fabrics</p>
                          <p className="font-body text-[12px] text-bark-medium mt-1">Sign in for a personalised experience</p>
                        </div>
                        <div className="px-5 py-4 border-b border-border">
                          <Link 
                            to="/login"
                            onClick={() => setProfileOpen(false)}
                            className="block w-full text-center bg-terracotta text-white font-body text-[13px] font-semibold uppercase tracking-[0.05em] py-2.5 rounded hover:bg-terracotta-light transition-colors"
                          >
                            Login / Sign Up
                          </Link>
                        </div>
                        <div className="pt-2 pb-3">
                          <DropdownItem to="/products?sort=newest" onClick={() => setProfileOpen(false)}>New Arrivals</DropdownItem>
                          <DropdownItem to="/products?sale=true" onClick={() => setProfileOpen(false)}>Sale</DropdownItem>
                          <DropdownItem to="/contact" onClick={() => setProfileOpen(false)}>Our Store</DropdownItem>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <IconAction
              icon={HeartIcon}
              label="Wishlist"
              badge={wishlistCount}
              onClick={() => navigate('/account?tab=wishlist')}
              ariaLabel={`Wishlist (${wishlistCount} items)`}
            />
            <IconAction
              icon={ShoppingBagIcon}
              label="Bag"
              badge={cartCount}
              onClick={() => setCartOpen(true)}
              ariaLabel={`Shopping bag (${cartCount} items)`}
            />
          </div>
        </div>

        {/* ── MOBILE NAV (< lg) ── */}
        <div className="lg:hidden flex items-center h-14 px-4 relative">
          {/* Hamburger — left */}
          <button
            className="p-2 -ml-2 rounded-lg hover:bg-cream-dark transition-colors"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Bars3Icon className="w-[22px] h-[22px] text-bark" />
          </button>

          {/* Logo — centered absolutely */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2"
          >
            <span className="font-accent text-lg font-medium tracking-wider text-bark">
              Khanna Fabrics
            </span>
          </Link>

          {/* Bag icon — right */}
          <div className="ml-auto">
            <button
              className="relative p-2 rounded-lg hover:bg-cream-dark transition-colors"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBagIcon className="w-[22px] h-[22px] text-bark-medium" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full
                             bg-terracotta text-white font-bold flex items-center justify-center"
                  style={{ fontSize: '10px' }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── Drawers ── */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={navLinks} />
    </>
  );
};

export default Navbar;
