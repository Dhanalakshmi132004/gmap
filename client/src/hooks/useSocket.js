import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const useSocket = (token) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (!token) {
      if (socket) socket.disconnect();
      setSocket(null);
      setOnlineUsers([]);
      return undefined;
    }

    const socketUrl =
      import.meta.env.VITE_SOCKET_URL ||
      import.meta.env.VITE_API_URL ||
      'http://localhost:5000';

    const newSocket = io(socketUrl, {
      auth: { token }
    });

    newSocket.on('onlineUsers', (users) => {
      setOnlineUsers(users || []);
    });

    setSocket(newSocket);

    return () => {
      newSocket.off('onlineUsers');
      newSocket.disconnect();
    };
  }, [token]);

  return { socket, onlineUsers };
};

export default useSocket;
