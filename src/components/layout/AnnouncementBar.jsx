import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  '🚚 Free delivery on orders above ₹999',
  '✨ New Arrivals: Festive 2025 Collection is here',
  '✂️ On-site tailoring available at our Connaught Place store',
  '⭐ Rated 4.7★ by 474+ customers — Delhi\'s most trusted ethnic wear',
];

const AnnouncementBar = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx(i => (i + 1) % messages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gold text-white text-center py-2 px-4 text-xs font-body font-medium tracking-wide overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.3 } }}
        >
          {messages[idx]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default AnnouncementBar;
