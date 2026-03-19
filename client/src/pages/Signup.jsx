import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import useAuth from '../hooks/useAuth.js';
import ThemeToggle from '../components/ThemeToggle.jsx';

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', adminKey: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        username: form.username,
        email: form.email,
        password: form.password
      };
      if (form.adminKey) payload.adminKey = form.adminKey;

      const { data } = await api.post('/api/auth/signup', payload);
      login(data);
      navigate('/chat');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="orb orb-rose w-72 h-72 -top-24 right-[-2rem]" />
      <div className="orb orb-blue w-80 h-80 -bottom-24 left-[-3rem]" />
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md glass-card rounded-3xl p-8 relative z-10">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">Get started</p>
          <h1 className="font-display text-3xl mt-2">Create your account</h1>
        </div>
        {error && <div className="mb-4 text-sm text-rose-300">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-muted">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl theme-input px-4 py-3"
              required
            />
          </div>
          <div>
            <label className="text-xs text-muted">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl theme-input px-4 py-3"
              required
            />
          </div>
          <div>
            <label className="text-xs text-muted">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl theme-input px-4 py-3"
              required
            />
          </div>
          <div>
            <label className="text-xs text-muted">Admin Key (optional)</label>
            <input
              type="password"
              name="adminKey"
              value={form.adminKey}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl theme-input px-4 py-3"
              placeholder="Only if you have one"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl btn-primary font-semibold transition"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>
        <p className="mt-6 text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-[var(--accent)] hover:opacity-80">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
