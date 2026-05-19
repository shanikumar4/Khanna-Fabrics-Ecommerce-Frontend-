import formatCurrency from '../../utils/formatCurrency';

/**
 * Displays price with optional discount — handles original/sale price layout.
 * @param {{ price: number, discountPrice?: number, size?: 'sm'|'md'|'lg' }} props
 */
const PriceDisplay = ({ price, discountPrice, size = 'md', className = '' }) => {
  const sizeMap = {
    sm: { sale: 'text-base', original: 'text-xs' },
    md: { sale: 'text-lg',   original: 'text-sm' },
    lg: { sale: 'text-2xl',  original: 'text-base' },
  };
  const s = sizeMap[size] || sizeMap.md;
  const hasSale = discountPrice && discountPrice < price;

  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className={`font-body font-semibold ${hasSale ? 'text-terracotta' : 'text-bark'} ${s.sale}`}>
        {formatCurrency(hasSale ? discountPrice : price)}
      </span>
      {hasSale && (
        <span className={`text-bark-light line-through font-body ${s.original}`}>
          {formatCurrency(price)}
        </span>
      )}
      {hasSale && (
        <span className="text-xs font-body font-semibold text-terracotta bg-terracotta/10 px-1.5 py-0.5 rounded">
          {Math.round(((price - discountPrice) / price) * 100)}% off
        </span>
      )}
    </span>
  );
};

export default PriceDisplay;
