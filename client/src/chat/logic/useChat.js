import { useCallback, useEffect, useState } from 'react';
import api from '../../api/axios.js';

const useChat = ({ socket, currentUser }) => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const fetchUsers = useCallback(async (search = '') => {
    setLoadingUsers(true);
    try {
      const query = search ? `?search=${encodeURIComponent(search)}` : '';
      const { data } = await api.get(`/api/users${query}`);
      setUsers(data);
    } catch (err) {
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  const fetchMessages = useCallback(async (userId) => {
    if (!userId) return;
    setLoadingMessages(true);
    try {
      const { data } = await api.get(`/api/messages/${userId}`);
      setMessages(data);
      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, unreadCount: 0 } : user
        )
      );
    } catch (err) {
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    if (selectedUser?._id) {
      fetchMessages(selectedUser._id);
    }
  }, [selectedUser, fetchMessages]);

  useEffect(() => {
    if (!socket) return;

    const handleIncoming = (message) => {
      const isParticipant =
        message.senderId === currentUser?.id || message.receiverId === currentUser?.id;
      const isCurrentChat =
        selectedUser &&
        (message.senderId === selectedUser._id || message.receiverId === selectedUser._id);

      if (isParticipant && isCurrentChat) {
        setMessages((prev) => [...prev, message]);
        if (message.receiverId === currentUser?.id) {
          fetchMessages(selectedUser._id);
        }
        return;
      }

      if (message.receiverId === currentUser?.id) {
        setUsers((prev) =>
          prev.map((user) =>
            user._id === message.senderId
              ? { ...user, unreadCount: (user.unreadCount || 0) + 1 }
              : user
          )
        );
      }
    };

    socket.on('messageReceived', handleIncoming);

    return () => {
      socket.off('messageReceived', handleIncoming);
    };
  }, [socket, selectedUser, currentUser, fetchMessages]);

  const sendMessage = async (text) => {
    if (!selectedUser?._id || !text.trim()) return;

    if (socket) {
      socket.emit('sendMessage', { receiverId: selectedUser._id, message: text });
    } else {
      const { data } = await api.post('/api/messages', {
        receiverId: selectedUser._id,
        message: text
      });
      setMessages((prev) => [...prev, data]);
    }
  };

  const selectUser = (user) => {
    setSelectedUser(user);
    if (user?._id) {
      setUsers((prev) =>
        prev.map((item) =>
          item._id === user._id ? { ...item, unreadCount: 0 } : item
        )
      );
    }
  };

  return {
    users,
    selectedUser,
    selectUser,
    messages,
    loadingMessages,
    loadingUsers,
    fetchUsers,
    sendMessage
  };
};

export default useChat;
