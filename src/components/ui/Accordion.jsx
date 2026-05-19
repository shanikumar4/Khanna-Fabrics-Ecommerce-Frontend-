import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

/**
 * @param {{ items: Array<{ title: string, content: React.ReactNode }>, className?: string }} props
 */
const Accordion = ({ items = [], className = '' }) => {
  const [open, setOpen] = useState(null);

  return (
    <div className={`divide-y divide-border ${className}`}>
      {items.map((item, i) => (
        <div key={i}>
          <button
            className="w-full flex items-center justify-between py-4 text-left font-body font-medium text-bark text-sm"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            {item.title}
            <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDownIcon className="w-4 h-4 text-bark-medium shrink-0" />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1, transition: { duration: 0.28 } }}
                exit={{ height: 0, opacity: 0, transition: { duration: 0.22 } }}
                className="overflow-hidden"
              >
                <div className="pb-4 text-sm text-bark-medium leading-relaxed font-body">
                  {item.content}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
