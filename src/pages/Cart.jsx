import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';

const Cart = () => {
  const { items } = useCart();
  const navigate = useNavigate();

  return (
    <MainLayout>
      <Helmet>
        <title>Your Bag — Khanna Fabrics</title>
      </Helmet>
      <div className="container-site py-12">
        <h1 className="font-display text-4xl text-bark mb-8">Your Bag</h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <ShoppingBagIcon className="w-20 h-20 text-border" />
            <p className="font-display text-2xl text-bark">Your bag is empty</p>
            <p className="text-bark-light font-body">Explore our collections and add pieces you love</p>
            <Button onClick={() => navigate('/products')} variant="primary" size="lg" className="mt-2">
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items (2/3) */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => (
                <div key={item.productId || i} className="bg-white rounded-2xl border-hairline p-5">
                  <CartItem item={item} />
                </div>
              ))}
            </div>

            {/* Summary (1/3) */}
            <div>
              <CartSummary />
              <Button
                onClick={() => navigate('/checkout')}
                size="full"
                className="mt-4"
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Cart;
