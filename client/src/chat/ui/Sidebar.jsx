import React from 'react';

const Sidebar = ({
  users,
  onlineUsers,
  selectedUserId,
  onSelectUser,
  onLogout,
  search,
  onSearch,
  loading
}) => {
  return (
    <aside className="p-5 flex flex-col theme-surface">
      {onLogout && (
        <button
          type="button"
          onClick={onLogout}
          className="mb-4 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2 text-sm text-[var(--danger)]"
        >
          Logout
        </button>
      )}
      <div className="mb-4">
        <label className="text-xs text-muted">Search users</label>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Type a name or email"
          className="mt-1 w-full rounded-xl theme-input px-4 py-3"
        />
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {loading && <p className="text-sm text-muted">Loading users...</p>}
        {!loading && users.length === 0 && (
          <p className="text-sm text-muted">No users found.</p>
        )}
        <div className="space-y-3">
          {users.map((user) => {
            const isOnline = onlineUsers.includes(user._id);
            const isActive = selectedUserId === user._id;
            return (
              <button
                key={user._id}
                onClick={() => onSelectUser(user)}
                className={`w-full text-left rounded-2xl border px-4 py-3 transition ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--surface)]'
                    : 'border-[var(--border)] bg-[var(--surface-strong)] hover:border-[var(--accent)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{user.username}</p>
                    <p className="text-xs text-muted">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {user.unreadCount > 0 && (
                      <span className="min-w-[20px] h-5 px-2 rounded-full bg-[var(--dot)] text-[10px] text-[var(--accent-contrast)] flex items-center justify-center">
                        {user.unreadCount}
                      </span>
                    )}
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isOnline ? 'bg-emerald-400' : 'bg-slate-500'
                      }`}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
