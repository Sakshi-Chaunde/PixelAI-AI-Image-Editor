import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiEye, FiEyeOff, FiLayers } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-main-background text-main-text flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-card-background border border-outline-variant shadow-2xl">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-6">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-purple to-secondary-blue flex items-center justify-center text-white">
            <FiLayers className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold">
            Pixel<span className="text-primary-purple">AI</span>
          </span>
        </Link>

        <h1 className="text-2xl font-bold text-center">Welcome back</h1>
        <p className="text-sm text-secondary-text text-center mt-1">Sign in to your PixelAI studio</p>

        <button
          type="button"
          onClick={() => setError('Google OAuth requires VITE_GOOGLE_CLIENT_ID in frontend/.env')}
          className="mt-6 w-full py-2.5 px-4 rounded-xl bg-surface-container-high border border-outline hover:border-primary-purple/50 text-sm font-medium flex items-center justify-center gap-2.5 transition-colors"
        >
          <FcGoogle className="w-5 h-5" />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-secondary-text">
          <div className="flex-1 h-px bg-outline-variant" />
          <span>OR</span>
          <div className="flex-1 h-px bg-outline-variant" />
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-secondary-text mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline text-sm text-main-text focus:outline-none focus:border-primary-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary-text mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline text-sm text-main-text focus:outline-none focus:border-primary-purple pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-text hover:text-main-text"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-secondary-text">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-primary-purple font-medium hover:underline">
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
