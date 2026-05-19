// Brand & API constants
export const BRAND_NAME = import.meta.env.VITE_BRAND_NAME || 'Khanna Fabrics';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9000/api';
export const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL || 'http://localhost:9000';
export const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY || '';
export const WA_NUMBER = import.meta.env.VITE_WA_NUMBER || '919891450729';
export const WA_NUMBER_2 = import.meta.env.VITE_WA_NUMBER_2 || '918178783492';
export const INSTAGRAM_HANDLE = import.meta.env.VITE_INSTAGRAM_HANDLE || 'khannafabrics';

// Storage keys
export const TOKEN_KEY = 'kf_token';
export const GUEST_CART_KEY = 'kf_guest_cart';
export const WISHLIST_KEY = 'kf_wishlist';

// Order statuses
export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

// Free delivery threshold
export const FREE_DELIVERY_THRESHOLD = 999;
export const DELIVERY_CHARGE = 99;

// Product categories
export const CATEGORIES = ['Kurtas', 'Sarees', 'Suits', 'Co-ords', 'Dupattas', 'Leggings', 'Fabric'];
export const OCCASIONS  = ['Daily', 'Festive', 'Wedding', 'Office', 'Casual'];
export const FABRICS    = ['Cotton', 'Chiffon', 'Chanderi', 'Silk', 'Georgette', 'Linen', 'Khadi'];
export const SIZES      = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Free Size'];

// WhatsApp deep-link helper
export const waLink = (msg = '') =>
  `https://wa.me/${WA_NUMBER}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
