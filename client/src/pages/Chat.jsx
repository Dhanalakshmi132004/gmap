import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import useSocket from '../hooks/useSocket.js';
import useChat from '../chat/logic/useChat.js';
import ChatLayout from '../chat/ui/ChatLayout.jsx';

const Chat = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const { socket, onlineUsers } = useSocket(token);

  const {
    users,
    selectedUser,
    selectUser,
    messages,
    loadingMessages,
    loadingUsers,
    fetchUsers,
    sendMessage
  } = useChat({ socket, currentUser: user });

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <ChatLayout
      currentUser={user}
      users={users}
      onlineUsers={onlineUsers}
      selectedUser={selectedUser}
      messages={messages}
      loadingMessages={loadingMessages}
      loadingUsers={loadingUsers}
      onSelectUser={selectUser}
      onSendMessage={sendMessage}
      onSearch={fetchUsers}
      onLogout={handleLogout}
      onAdminNavigate={() => navigate('/admin')}
    />
  );
};

export default Chat;
