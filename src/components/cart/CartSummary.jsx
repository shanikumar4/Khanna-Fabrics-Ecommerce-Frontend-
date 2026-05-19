import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { FREE_DELIVERY_THRESHOLD } from '../../config/constants';

const CartSummary = ({ compact = false }) => {
  const { subtotal, delivery, total, isFreeDelivery } = useCart();

  if (compact) {
    return (
      <div className="space-y-1 text-sm font-body">
        <div className="flex justify-between text-bark-medium">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-bark-medium">
          <span>Delivery</span>
          <span className={isFreeDelivery ? 'text-success font-medium' : ''}>
            {isFreeDelivery ? 'FREE' : formatCurrency(delivery)}
          </span>
        </div>
        <div className="flex justify-between font-semibold text-bark border-t border-border pt-2 mt-2">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
        {!isFreeDelivery && (
          <p className="text-xs text-bark-light mt-1">
            Add {formatCurrency(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border-hairline p-6 space-y-3 font-body sticky top-24">
      <h2 className="font-display text-xl text-bark mb-4">Order Summary</h2>
      <div className="flex justify-between text-sm text-bark-medium">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm text-bark-medium">
        <span>Delivery</span>
        <span className={isFreeDelivery ? 'text-success font-medium' : ''}>
          {isFreeDelivery ? 'FREE' : formatCurrency(delivery)}
        </span>
      </div>
      <div className="border-t border-border pt-3 flex justify-between font-semibold text-base text-bark">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>
      {!isFreeDelivery && (
        <p className="text-xs text-bark-light">
          Add {formatCurrency(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery
        </p>
      )}
      <div className="mt-4 space-y-2 text-xs text-bark-light">
        <p>✓ Free 7-day returns</p>
        <p>✓ Secure payment via Razorpay</p>
      </div>
    </div>
  );
};

export default CartSummary;
