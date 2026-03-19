import React, { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import MessageList from './MessageList.jsx';
import MessageInput from './MessageInput.jsx';
import ThemeToggle from '../../components/ThemeToggle.jsx';

const ChatLayout = ({
  currentUser,
  users,
  onlineUsers,
  selectedUser,
  messages,
  loadingUsers,
  loadingMessages,
  onSelectUser,
  onSendMessage,
  onSearch,
  onLogout,
  onAdminNavigate
}) => {
  const [search, setSearch] = useState('');

  const handleSearch = (value) => {
    setSearch(value);
    onSearch(value);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="orb orb-blue w-96 h-96 -top-32 -right-24" />
      <div className="orb orb-purple w-72 h-72 -bottom-20 left-[-2rem]" />
      <header className="px-6 py-5 flex items-center justify-between theme-surface relative z-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted">MERN Chat</p>
          <h1 className="font-display text-2xl">Welcome, {currentUser?.username}</h1>
        </div>
        <div className="flex items-center gap-3">
          {currentUser?.role === 'admin' && (
            <button
              onClick={onAdminNavigate}
              className="px-4 py-2 rounded-xl border border-emerald-400/50 text-emerald-500 bg-emerald-400/10"
            >
              Admin Dashboard
            </button>
          )}
          <ThemeToggle />
          <button
            onClick={onLogout}
            className="px-4 py-2 rounded-xl border border-[var(--border)] text-[var(--danger)] bg-[var(--surface)]"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[340px_1fr] relative z-10">
        <Sidebar
          users={users}
          onlineUsers={onlineUsers}
          selectedUserId={selectedUser?._id}
          onSelectUser={onSelectUser}
          onLogout={onLogout}
          search={search}
          onSearch={handleSearch}
          loading={loadingUsers}
        />
        <div className="flex flex-col theme-surface-strong">
          <div className="px-6 py-4 border-b border-[var(--border)]">
            <h2 className="text-lg font-display">
              {selectedUser ? `Chatting with ${selectedUser.username}` : 'Pick a contact to start'}
            </h2>
            {selectedUser && (
              <p className="text-xs text-muted">{selectedUser.email}</p>
            )}
          </div>
          <MessageList
            messages={messages}
            currentUser={currentUser}
            loading={loadingMessages}
          />
          <MessageInput
            disabled={!selectedUser}
            onSend={onSendMessage}
          />
        </div>
      </div>
    </div>
  );
};

export default ChatLayout;
