import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../utils/validators';
import toast from 'react-hot-toast';

const Login = () => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [apiError, setApiError] = useState('');   // inline banner for server errors
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    // clear field error on change
    if (errors[e.target.name]) setErrors(p => ({ ...p, [e.target.name]: '' }));
    // clear api error when user starts correcting
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    // Client-side validation first
    const errs = validateLogin(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const data = await login(form);
      // Backend returns flat: { _id, fullName, email, role, token }
      toast.success(`Welcome back, ${data.fullName?.split(' ')[0] || 'there'}! 👋`);
      navigate(data.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      if (err.message === 'ACCOUNT_BLOCKED') {
        setApiError('Your account has been suspended. Please contact us at hello@khannafabrics.store');
      } else {
        const msg = err?.response?.data?.message || 'Invalid email or password. Please try again.';
        setApiError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your Khanna Fabrics account">
      <Helmet><title>Sign In — Khanna Fabrics</title></Helmet>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>

        {/* ── Inline API error banner ── */}
        {apiError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>{apiError}</span>
          </div>
        )}

        <Input
          label="Email Address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="priya@example.com"
          autoComplete="email"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="••••••••"
          autoComplete="current-password"
        />

        <Button type="submit" loading={loading} size="full">Sign In</Button>
      </form>

      <p className="text-center text-sm text-bark-medium font-body mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-terracotta font-medium hover:underline">Create one</Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
