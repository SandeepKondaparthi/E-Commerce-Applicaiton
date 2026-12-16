import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [tab, setTab] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  if (isAuthenticated) {
    navigate(from, { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (tab === 'signin') {
        await login(email, password);
      } else {
        await register(name, email, password, phone || undefined);
      }
      navigate(from, { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.fieldErrors?.email ||
        'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface rounded-xl border border-outline shadow-sm p-6 md:p-8">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[32px] text-secondary">shopping_bag</span>
            <span className="text-2xl font-bold text-primary">
              One<span className="text-secondary">Store</span>
            </span>
          </Link>
        </div>

        <div className="flex rounded-lg bg-surface-container p-1 mb-6">
          <button
            type="button"
            onClick={() => { setTab('signin'); setError(''); }}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition ${
              tab === 'signin' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setTab('signup'); setError(''); }}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition ${
              tab === 'signup' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'signup' && (
            <div>
              <label className="block text-sm font-semibold text-primary mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3 py-2.5 rounded border border-outline text-sm focus:border-primary focus:ring-2 focus:ring-secondary/30 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-primary mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-3 py-2.5 rounded border border-outline text-sm focus:border-primary focus:ring-2 focus:ring-secondary/30 outline-none"
            />
          </div>

          {tab === 'signup' && (
            <div>
              <label className="block text-sm font-semibold text-primary mb-1">Phone (optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile number"
                className="w-full px-3 py-2.5 rounded border border-outline text-sm focus:border-primary focus:ring-2 focus:ring-secondary/30 outline-none"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-semibold text-primary">Password</label>
              {tab === 'signin' && (
                <Link to="/forgot-password" className="text-xs text-primary underline hover:opacity-80">
                  Forgot password?
                </Link>
              )}
            </div>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={tab === 'signup' ? 'At least 6 characters' : 'Enter your password'}
              className="w-full px-3 py-2.5 rounded border border-outline text-sm focus:border-primary focus:ring-2 focus:ring-secondary/30 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition disabled:opacity-60"
          >
            {submitting
              ? 'Please wait…'
              : tab === 'signin'
                ? 'Sign In to OneStore'
                : 'Create Account'}
          </button>
        </form>

        <p className="text-xs text-on-surface-variant text-center mt-6">
          Demo accounts: customer@onestore.com / password123
        </p>
      </div>
    </div>
  );
}
