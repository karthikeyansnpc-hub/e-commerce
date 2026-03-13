import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { InlineLoader } from '../components/Loader';
import './Auth.css';

export default function Login() {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate(redirect);
  }, [user, navigate, redirect]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb orb-1" />
      <div className="auth-orb orb-2" />
      <div className="auth-card">
        <div className="auth-logo">
          <Link to="/">⚡ ShopWave</Link>
        </div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-sub">Sign in to your account to continue</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading}>
            {loading ? <InlineLoader /> : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <div className="demo-accounts">
          <p className="demo-label">Demo accounts:</p>
          <button className="demo-btn" onClick={() => setForm({ email: 'admin@shopwave.com', password: 'admin123' })}>
            <span className="badge badge-purple">Admin</span> admin@shopwave.com
          </button>
          <button className="demo-btn" onClick={() => setForm({ email: 'john@example.com', password: 'user123' })}>
            <span className="badge badge-gray">User</span> john@example.com
          </button>
        </div>

        <p className="auth-switch">
          Don't have an account?{' '}
          <Link to={`/register${redirect !== '/' ? `?redirect=${redirect}` : ''}`}>Create one free</Link>
        </p>
      </div>
    </div>
  );
}
