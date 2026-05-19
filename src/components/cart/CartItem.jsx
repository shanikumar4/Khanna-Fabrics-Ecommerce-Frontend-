import { TrashIcon } from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import QuantityStepper from '../ui/QuantityStepper';
import PriceDisplay from '../ui/PriceDisplay';
import { IMAGE_BASE_URL } from '../../config/constants';

const CartItem = ({ item }) => {
  const { updateQty, removeItem } = useCart();
  const productId = item.productId || item.product?._id || item._id;
  const image     = item.image || item.product?.images?.[0];
  const name      = item.name || item.product?.name;
  const price     = item.price || item.product?.price;
  const imageUrl  = image?.startsWith('http') ? image : `${IMAGE_BASE_URL}/uploads/${image}`;

  return (
    <article className="flex gap-3">
      {/* Image */}
      <div className="w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-cream-dark">
        {image ? (
          <img src={imageUrl} alt={name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full bg-border" />
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-body font-medium text-bark leading-snug truncate">{name}</p>
        {item.size  && <p className="text-xs text-bark-light mt-0.5">Size: {item.size}</p>}
        {item.color && <p className="text-xs text-bark-light">Color: {item.color}</p>}
        <div className="mt-2">
          <PriceDisplay price={price} size="sm" />
        </div>
        <div className="flex items-center justify-between mt-2">
          <QuantityStepper value={item.quantity || 1} onChange={(q) => updateQty(productId, q)} />
          <button
            onClick={() => removeItem(productId)}
            className="p-1.5 rounded-lg hover:bg-red-50 text-bark-light hover:text-danger transition-colors"
            aria-label="Remove item"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default CartItem;
