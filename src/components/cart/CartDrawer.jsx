import { Link, useNavigate } from 'react-router-dom';
import Drawer from '../ui/Drawer';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';

const CartDrawer = ({ open, onClose }) => {
  const { items, cartCount } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <Drawer open={open} onClose={onClose} side="right" title={`Your Bag (${cartCount})`}>
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 gap-4 p-6 text-center">
          <ShoppingBagIcon className="w-16 h-16 text-border" />
          <p className="font-display text-xl text-bark">Your bag is empty</p>
          <p className="text-sm text-bark-light">Add pieces you love to get started</p>
          <Button onClick={onClose} variant="outline" size="md">
            Start Shopping
          </Button>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.map((item, i) => (
              <CartItem key={item.productId || item._id || i} item={item} />
            ))}
          </div>

          {/* Summary + CTAs */}
          <div className="border-t border-border p-6 space-y-4 bg-cream shrink-0">
            <CartSummary compact />
            <Button onClick={handleCheckout} size="full">
              Checkout
            </Button>
            <Link
              to="/cart"
              onClick={onClose}
              className="block text-center text-sm text-bark-medium hover:text-terracotta transition-colors underline underline-offset-2"
            >
              View full cart
            </Link>
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;
