import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../api/auth.api';
import { validateRegister } from '../utils/validators';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm]         = useState({ fullName: '', email: '', mobile: '', password: '', confirmPassword: '' });
  const [errors, setErrors]     = useState({});
  const [apiError, setApiError] = useState('');   // inline banner for server errors
  const [loading, setLoading]   = useState(false);
  const { loginWithData } = useAuth();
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
    const errs = validateRegister(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser(form);
      loginWithData(data);           // token from register response → no second login call
      toast.success('Account created! Welcome to Khanna Fabrics 🌸');
      navigate('/');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Registration failed. Please try again.';
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join thousands of women who shop with us">
      <Helmet><title>Register — Khanna Fabrics</title></Helmet>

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
          label="Full Name"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          error={errors.fullName}
          placeholder="Priya Sharma"
          autoComplete="name"
        />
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
          label="Mobile Number"
          name="mobile"
          type="tel"
          value={form.mobile}
          onChange={handleChange}
          error={errors.mobile}
          placeholder="9876543210"
          autoComplete="tel"
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Min 8 chars, A-Z, a-z, 0-9, @$!%*?&"
          autoComplete="new-password"
        />
        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          placeholder="Re-enter your password"
          autoComplete="new-password"
        />

        <Button type="submit" loading={loading} size="full">Create Account</Button>
      </form>

      <p className="text-center text-sm text-bark-medium font-body mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-terracotta font-medium hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
