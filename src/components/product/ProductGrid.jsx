import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { ProductCardSkeleton } from '../ui/Skeleton';
import { staggerContainer, fadeUp } from '../../animations/variants';

/**
 * @param {{ products: Array, loading?: boolean, cols?: number }} props
 */
const ProductGrid = ({ products = [], loading = false, cols = 3, className = '' }) => {
  const colClass = {
    2: 'grid-cols-2 md:grid-cols-2 lg:grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }[cols] || 'grid-cols-2 md:grid-cols-3';

  if (loading) {
    return (
      <div className={`grid ${colClass} gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-12 ${className}`}>
        {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="w-20 h-20 text-border">
          {/* Hanger SVG */}
          <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M40 16 C40 16 40 8 48 8 C56 8 56 16 48 20" strokeLinecap="round"/>
            <path d="M48 20 L16 44 A4 4 0 0 0 16 52 L64 52 A4 4 0 0 0 64 44 Z"/>
          </svg>
        </div>
        <p className="font-display text-2xl text-bark">No products found</p>
        <p className="text-sm text-bark-light">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <motion.div
      className={`grid ${colClass} gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-12 ${className}`}
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {products.map(product => (
        <motion.div key={product._id} variants={fadeUp}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductGrid;
