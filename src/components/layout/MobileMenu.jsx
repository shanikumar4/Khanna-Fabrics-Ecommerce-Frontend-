import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { mobileMenuVariants, staggerContainer, fadeUp } from '../../animations/variants';
import { useAuth } from '../../context/AuthContext';

const MobileMenu = ({ open, onClose, links = [] }) => {
  const { user, isLoggedIn, logout } = useAuth();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-bark/50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            className="fixed inset-y-0 left-0 z-50 w-4/5 max-w-xs bg-cream flex flex-col"
            variants={mobileMenuVariants}
            initial="initial" animate="animate" exit="exit"
          >
            <div className="flex items-center justify-between p-6 border-b border-border shrink-0">
              <span className="font-accent text-lg tracking-wider text-bark">Khanna Fabrics</span>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-cream-dark" aria-label="Close menu">
                <XMarkIcon className="w-5 h-5 text-bark-medium" />
              </button>
            </div>

            {/* PROFILE SECTION (Top of Mobile Menu) */}
            <div className="px-6 py-5 border-b border-border bg-[#F5EFE7] shrink-0">
              {isLoggedIn ? (
                <div>
                  <p className="font-display text-[22px] font-semibold text-bark mb-1">
                    Hello, {user?.fullName?.split(' ')[0] || 'There'}
                  </p>
                  {user?.mobile && (
                    <p className="font-body text-[13px] text-bark-medium">
                      {user.mobile}
                    </p>
                  )}
                </div>
              ) : (
                <Link 
                  to="/login" 
                  onClick={onClose}
                  className="font-body text-[14px] text-terracotta font-semibold hover:underline block"
                >
                  Sign In / Register
                </Link>
              )}
            </div>

            <motion.nav
              className="flex-1 flex flex-col p-6 gap-1 overflow-y-auto"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {links.map((link, i) => (
                <motion.div key={link.to} variants={fadeUp}>
                  <Link
                    to={link.to}
                    onClick={onClose}
                    className="block py-3 text-base font-body font-medium text-bark-medium hover:text-terracotta border-b border-border/50 transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {isLoggedIn ? (
                <motion.div variants={fadeUp} className="mt-6 flex flex-col gap-1 border-t border-border/50 pt-4">
                  <Link to="/account" onClick={onClose} className="block py-3 text-base font-body font-medium text-bark-medium hover:text-terracotta transition-colors">My Account</Link>
                  <Link to="/account?tab=orders" onClick={onClose} className="block py-3 text-base font-body font-medium text-bark-medium hover:text-terracotta transition-colors">Orders</Link>
                  <Link to="/account?tab=wishlist" onClick={onClose} className="block py-3 text-base font-body font-medium text-bark-medium hover:text-terracotta transition-colors">Wishlist</Link>
                  <button onClick={() => { onClose(); logout(); }} className="block w-full text-left py-3 text-base font-body font-medium text-danger hover:text-danger/80 transition-colors">Sign Out</button>
                </motion.div>
              ) : (
                <motion.div variants={fadeUp} className="mt-6 flex flex-col gap-3">
                  <Link to="/login" onClick={onClose} className="btn-base px-6 py-3 bg-terracotta text-white rounded-lg text-sm font-medium justify-center">
                    Sign In
                  </Link>
                  <Link to="/register" onClick={onClose} className="btn-base px-6 py-3 border border-terracotta text-terracotta rounded-lg text-sm font-medium justify-center">
                    Create Account
                  </Link>
                </motion.div>
              )}
            </motion.nav>

            <div className="p-6 border-t border-border shrink-0">
              <p className="text-xs text-bark-light font-body">Est. 1982 · Connaught Place, New Delhi</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
