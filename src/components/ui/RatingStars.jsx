import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutline } from '@heroicons/react/24/outline';

/**
 * @param {{ rating: number, max?: number, size?: 'sm'|'md', className?: string }} props
 */
const RatingStars = ({ rating = 0, max = 5, size = 'sm', className = '' }) => {
  const sizeClass = size === 'md' ? 'w-5 h-5' : 'w-3.5 h-3.5';

  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(rating);
        return filled ? (
          <StarIcon key={i} className={`${sizeClass} text-gold`} />
        ) : (
          <StarOutline key={i} className={`${sizeClass} text-border`} />
        );
      })}
    </span>
  );
};

export default RatingStars;
