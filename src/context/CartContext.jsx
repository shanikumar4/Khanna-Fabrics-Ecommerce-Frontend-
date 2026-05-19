import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCartItem, removeFromCart } from '../api/cart.api';
import { useAuth } from './AuthContext';
import { GUEST_CART_KEY, FREE_DELIVERY_THRESHOLD, DELIVERY_CHARGE } from '../config/constants';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isLoggedIn } = useAuth();
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart from backend (if logged in) or localStorage (guest)
  const loadCart = useCallback(async () => {
    if (isLoggedIn) {
      try {
        setLoading(true);
        const data = await getCart();
        setItems(data.items || data.cart?.items || []);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const stored = localStorage.getItem(GUEST_CART_KEY);
        setItems(stored ? JSON.parse(stored) : []);
      } catch {
        setItems([]);
      }
    }
  }, [isLoggedIn]);

  useEffect(() => { loadCart(); }, [loadCart]);

  // Persist guest cart to localStorage whenever items change
  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
    }
  }, [items, isLoggedIn]);

  const addItem = useCallback(async (product, quantity = 1) => {
    if (isLoggedIn) {
      try {
        const data = await addToCart(product._id, quantity);
        setItems(data.items || data.cart?.items || []);
        toast.success('Added to bag!');
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Could not add to bag');
      }
    } else {
      setItems(prev => {
        const existing = prev.find(i => i.productId === product._id);
        if (existing) {
          return prev.map(i =>
            i.productId === product._id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, {
          productId: product._id,
          name: product.name,
          price: product.discountPrice || product.price,
          image: product.images?.[0],
          quantity,
        }];
      });
      toast.success('Added to bag!');
    }
  }, [isLoggedIn]);

  const updateQty = useCallback(async (productId, quantity) => {
    if (quantity < 1) return;
    if (isLoggedIn) {
      try {
        const data = await updateCartItem(productId, quantity);
        setItems(data.items || data.cart?.items || []);
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Update failed');
      }
    } else {
      setItems(prev =>
        prev.map(i => i.productId === productId ? { ...i, quantity } : i)
      );
    }
  }, [isLoggedIn]);

  const removeItem = useCallback(async (productId) => {
    if (isLoggedIn) {
      try {
        const data = await removeFromCart(productId);
        setItems(data.items || data.cart?.items || []);
      } catch (err) {
        toast.error('Could not remove item');
      }
    } else {
      setItems(prev => prev.filter(i => i.productId !== productId));
    }
  }, [isLoggedIn]);

  const clearCart = useCallback(() => {
    setItems([]);
    if (!isLoggedIn) localStorage.removeItem(GUEST_CART_KEY);
  }, [isLoggedIn]);

  // Derived values
  const cartCount   = items.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const subtotal    = items.reduce((sum, i) => sum + ((i.price || 0) * (i.quantity || 1)), 0);
  const delivery    = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_CHARGE;
  const total       = subtotal + delivery;
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;

  return (
    <CartContext.Provider value={{
      items, cartCount, subtotal, delivery, total, isFreeDelivery, loading,
      addItem, updateQty, removeItem, clearCart, loadCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
};

export default CartContext;
