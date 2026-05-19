import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import ProtectedRoute from './hooks/ProtectedRoute';

// Lazy-loaded pages
const Home             = lazy(() => import('./pages/Home'));
const Products         = lazy(() => import('./pages/Products'));
const ProductDetail    = lazy(() => import('./pages/ProductDetail'));
const Cart             = lazy(() => import('./pages/Cart'));
const Checkout         = lazy(() => import('./pages/Checkout'));
const OrderConfirmation= lazy(() => import('./pages/OrderConfirmation'));
const Account          = lazy(() => import('./pages/Account'));
const Login            = lazy(() => import('./pages/Login'));
const Register         = lazy(() => import('./pages/Register'));
const About            = lazy(() => import('./pages/About'));
const Contact          = lazy(() => import('./pages/Contact'));
const NotFound         = lazy(() => import('./pages/NotFound'));

// Admin
const Dashboard        = lazy(() => import('./pages/admin/Dashboard'));
const ProductsAdmin    = lazy(() => import('./pages/admin/ProductsAdmin'));
const OrdersAdmin      = lazy(() => import('./pages/admin/OrdersAdmin'));
const UsersAdmin       = lazy(() => import('./pages/admin/UsersAdmin'));
const Reports          = lazy(() => import('./pages/admin/Reports'));

// Fallback spinner
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-cream">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
      <span className="font-accent text-sm text-bark-light tracking-wider">Khanna Fabrics</span>
    </div>
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Public */}
                  <Route path="/"                element={<Home />} />
                  <Route path="/products"        element={<Products />} />
                  <Route path="/products/:id"    element={<ProductDetail />} />
                  <Route path="/about"           element={<About />} />
                  <Route path="/contact"         element={<Contact />} />
                  <Route path="/login"           element={<Login />} />
                  <Route path="/register"        element={<Register />} />

                  {/* Protected — any logged-in user */}
                  <Route path="/cart" element={
                    <ProtectedRoute><Cart /></ProtectedRoute>
                  } />
                  <Route path="/checkout" element={
                    <ProtectedRoute><Checkout /></ProtectedRoute>
                  } />
                  <Route path="/orders/confirmation/:orderNumber" element={
                    <ProtectedRoute><OrderConfirmation /></ProtectedRoute>
                  } />
                  <Route path="/account" element={
                    <ProtectedRoute><Account /></ProtectedRoute>
                  } />

                  {/* Admin — role guard */}
                  <Route path="/admin" element={
                    <ProtectedRoute adminOnly><Dashboard /></ProtectedRoute>
                  } />
                  <Route path="/admin/products" element={
                    <ProtectedRoute adminOnly><ProductsAdmin /></ProtectedRoute>
                  } />
                  <Route path="/admin/orders" element={
                    <ProtectedRoute adminOnly><OrdersAdmin /></ProtectedRoute>
                  } />
                  <Route path="/admin/users" element={
                    <ProtectedRoute adminOnly><UsersAdmin /></ProtectedRoute>
                  } />
                  <Route path="/admin/reports" element={
                    <ProtectedRoute adminOnly><Reports /></ProtectedRoute>
                  } />

                  {/* 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
