import { addToCart } from '../api/cart.api';
import { GUEST_CART_KEY } from '../config/constants';

/**
 * Merge the localStorage guest cart into the authenticated user's backend cart.
 * Called immediately after login.
 */
export const mergeGuestCart = async () => {
  try {
    const stored = localStorage.getItem(GUEST_CART_KEY);
    if (!stored) return;

    const guestItems = JSON.parse(stored);
    if (!Array.isArray(guestItems) || guestItems.length === 0) return;

    // Sequential add to avoid race conditions
    for (const item of guestItems) {
      try {
        await addToCart(item.productId || item._id, item.quantity || 1);
      } catch (err) {
        // Item may no longer be available — skip silently
        console.warn('Could not merge cart item:', item, err?.response?.data?.message);
      }
    }

    localStorage.removeItem(GUEST_CART_KEY);
  } catch (err) {
    console.warn('Guest cart merge failed:', err);
  }
};

export default mergeGuestCart;
