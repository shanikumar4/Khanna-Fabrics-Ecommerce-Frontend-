import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginUser, getProfile } from '../api/auth.api';
import { TOKEN_KEY } from '../config/constants';
import { mergeGuestCart } from '../utils/mergeGuestCart';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(true); // initial profile load

  // On mount: restore session from token
  // Backend GET /api/auth/profile returns: { message, data: { user fields } }
  useEffect(() => {
    if (token) {
      getProfile()
        .then(res => {
          // Support both: { data: user } envelope and flat user object
          const userData = res?.data ?? res?.user ?? res;
          setUser(userData);
        })
        .catch(() => {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const login = useCallback(async (credentials) => {
    const data = await loginUser(credentials);

    // Backend POST /api/auth/login returns a flat object: { _id, fullName, email, role, token }
    // There is no nested .user key — extract user fields by stripping token out
    const { token: tkn, ...userFields } = data;

    // Handle blocked account (check flat field)
    if (userFields.isBlocked) {
      throw new Error('ACCOUNT_BLOCKED');
    }

    localStorage.setItem(TOKEN_KEY, tkn);
    setToken(tkn);
    setUser(userFields);   // { _id, fullName, email, mobile, role }

    // Merge guest cart silently in the background
    mergeGuestCart().catch(() => {});

    return data;
  }, []);

  // Use when you already have the token+user from a previous API response (e.g. after register)
  const loginWithData = useCallback((data) => {
    const tkn = data.token;
    const userData = data.user ?? data; // backend may return flat or nested
    localStorage.setItem(TOKEN_KEY, tkn);
    setToken(tkn);
    setUser(userData);
    mergeGuestCart().catch(() => {});
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    toast.success('Logged out successfully');
    window.location.href = '/';
  }, []);

  const updateUserState = useCallback((updatedUser) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
  }, []);

  const isAdmin = user?.role === 'admin';
  const isLoggedIn = !!token && !!user;

  return (
    <AuthContext.Provider value={{ user, token, isAdmin, isLoggedIn, loading, login, loginWithData, logout, updateUserState }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};

export default AuthContext;
