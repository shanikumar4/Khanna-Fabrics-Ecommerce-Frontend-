import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { cartDrawerVariants, bottomSheetVariants, modalOverlay } from '../../animations/variants';

/**
 * @param {{ open: boolean, onClose: () => void, side?: 'right'|'left'|'bottom', title?: string, className?: string }} props
 */
const Drawer = ({ open, onClose, side = 'right', title, className = '', children }) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const variants = side === 'bottom' ? bottomSheetVariants : cartDrawerVariants;

  const positionClass = {
    right:  'inset-y-0 right-0 w-full max-w-md flex-col',
    left:   'inset-y-0 left-0 w-full max-w-md flex-col',
    bottom: 'inset-x-0 bottom-0 rounded-t-2xl max-h-[85vh] flex-col',
  }[side];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-bark/40 backdrop-blur-sm"
            onClick={onClose}
            {...modalOverlay}
          />
          {/* Drawer panel */}
          <motion.div
            className={`absolute flex bg-white shadow-2xl overflow-hidden ${positionClass} ${className}`}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
              {title && <h2 className="font-display text-xl text-bark">{title}</h2>}
              <button
                onClick={onClose}
                className="ml-auto p-1.5 rounded-lg hover:bg-cream-dark transition-colors"
                aria-label="Close"
              >
                <XMarkIcon className="w-5 h-5 text-bark-medium" />
              </button>
            </div>
            {/* Content */}
            <div className="flex-1 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
