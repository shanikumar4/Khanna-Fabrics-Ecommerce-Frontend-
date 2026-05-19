import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { modalOverlay, modalContent } from '../../animations/variants';

/**
 * @param {{ open: boolean, onClose: () => void, title?: string, className?: string }} props
 */
const Modal = ({ open, onClose, title, className = '', children }) => {
  const closeRef = useRef(null);

  // Focus trap: focus close button on open
  useEffect(() => {
    if (open) {
      setTimeout(() => closeRef.current?.focus(), 50);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
          {...modalOverlay}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-bark/50 backdrop-blur-sm"
            onClick={onClose}
            {...modalOverlay}
          />
          {/* Content */}
          <motion.div
            className={`relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto ${className}`}
            {...modalContent}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              {title && <h2 className="font-display text-xl text-bark">{title}</h2>}
              <button
                ref={closeRef}
                onClick={onClose}
                className="ml-auto p-1.5 rounded-lg hover:bg-cream-dark transition-colors"
                aria-label="Close dialog"
              >
                <XMarkIcon className="w-5 h-5 text-bark-medium" />
              </button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
