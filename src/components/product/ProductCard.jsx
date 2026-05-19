import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import Badge from '../ui/Badge';
import PriceDisplay from '../ui/PriceDisplay';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { IMAGE_BASE_URL } from '../../config/constants';

/**
 * @param {{ product: Object, showBadge?: boolean }} props
 */
const ProductCard = ({ product, showBadge = true, className = '' }) => {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();

  const wishlisted = isWishlisted(product._id);
  const mainImage  = product.images?.[0];
  const hoverImage = product.images?.[1] || mainImage;

  const getImageUrl = (img) =>
    img?.startsWith('http') ? img : `${IMAGE_BASE_URL}/uploads/${img}`;

  const badge = product.isFeatured ? 'bestseller'
    : product.discountPrice ? 'sale'
    : product.isNew ? 'new'
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, 1);
  };

  return (
    <motion.article
      className={`relative group flex flex-col cursor-pointer ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <Link to={`/products/${product._id}`} className="block">
        {/* Image container */}
        <div className="relative aspect-portrait overflow-hidden rounded-xl bg-cream-dark">
          {/* Badge */}
          {showBadge && badge && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant={badge} label={badge === 'bestseller' ? 'Bestseller' : badge === 'sale' ? 'Sale' : 'New'} />
            </div>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); toggle(product._id); }}
            className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {wishlisted
              ? <HeartSolid className="w-4 h-4 text-terracotta" />
              : <HeartIcon className="w-4 h-4 text-bark-medium" />
            }
          </button>

          {/* Primary image */}
          <img
            src={getImageUrl(mainImage)}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-opacity duration-300"
            style={{ opacity: hovered && hoverImage !== mainImage ? 0 : 1 }}
          />

          {/* Hover image (cross-fade) */}
          {hoverImage && hoverImage !== mainImage && (
            <img
              src={getImageUrl(hoverImage)}
              alt={product.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
              style={{ opacity: hovered ? 1 : 0 }}
            />
          )}

          {/* Quick Add pill */}
          <AnimatePresence>
            {hovered && (
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                onClick={handleAddToCart}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-bark text-xs font-body font-medium px-4 py-2 rounded-full shadow-card hover:bg-terracotta hover:text-white transition-colors flex items-center gap-1.5"
              >
                <ShoppingBagIcon className="w-3.5 h-3.5" />
                Add to Bag
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Info */}
        <div className="mt-3 px-1 space-y-1">
          {product.category && (
            <p className="text-label text-bark-light text-[10px]">{product.category}</p>
          )}
          <p className="text-sm font-body font-medium text-bark leading-snug line-clamp-2">{product.name}</p>
          {product.fabric && (
            <p className="text-xs text-bark-light">{product.fabric}</p>
          )}
          <PriceDisplay price={product.price} discountPrice={product.discountPrice} size="sm" />
        </div>
      </Link>
    </motion.article>
  );
};

export default ProductCard;
