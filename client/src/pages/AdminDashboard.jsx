import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import useAuth from '../hooks/useAuth.js';
import ThemeToggle from '../components/ThemeToggle.jsx';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchUsers = async (term = '') => {
    setLoading(true);
    try {
      const query = term ? `?search=${encodeURIComponent(term)}` : '';
      const { data } = await api.get(`/api/admin/users${query}`);
      setUsers(data.users || []);
      setTotal(data.total || 0);
    } catch (err) {
      setUsers([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchUsers(value);
  };

  return (
    <div className="min-h-screen p-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="orb orb-blue w-80 h-80 -top-24 -right-24" />
      <div className="orb orb-purple w-72 h-72 -bottom-24 left-[-2rem]" />
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between relative z-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted">Admin</p>
          <h1 className="font-display text-3xl">User Management</h1>
          <p className="text-sm text-muted">Total users: {total}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/chat')}
            className="px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]"
          >
            Back to Chat
          </button>
          <ThemeToggle />
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl border border-[var(--border)] text-[var(--danger)] bg-[var(--surface)]"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mb-4 relative z-10">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search by username or email"
          className="w-full max-w-md rounded-xl theme-input px-4 py-3"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl theme-surface-strong relative z-10">
        <table className="w-full text-left">
          <thead className="text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-4">Username</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Role</th>
              <th className="px-5 py-4">Created</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading && (
              <tr>
                <td colSpan="4" className="px-5 py-6 text-muted">
                  Loading users...
                </td>
              </tr>
            )}
            {!loading && users.length === 0 && (
              <tr>
                <td colSpan="4" className="px-5 py-6 text-muted">
                  No users found.
                </td>
              </tr>
            )}
            {!loading &&
              users.map((user) => (
                <tr key={user._id} className="border-t border-[var(--border)]">
                  <td className="px-5 py-4 font-semibold">{user.username}</td>
                  <td className="px-5 py-4 text-muted">{user.email}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs border ${
                        user.role === 'admin'
                          ? 'border-emerald-400/60 text-emerald-500'
                          : 'border-[var(--border)] text-muted'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
