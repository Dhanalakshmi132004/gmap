const Message = require('../models/Message');

const setupSocket = (io) => {
  const onlineUsers = new Map();

  const broadcastOnlineUsers = () => {
    io.emit('onlineUsers', Array.from(onlineUsers.keys()));
  };

  io.on('connection', (socket) => {
    const user = socket.user;
    if (!user) {
      socket.disconnect();
      return;
    }

    if (!onlineUsers.has(user.id)) {
      onlineUsers.set(user.id, new Set());
    }
    onlineUsers.get(user.id).add(socket.id);

    socket.join(user.id);
    broadcastOnlineUsers();

    socket.on('sendMessage', async (payload, callback) => {
      try {
        const { receiverId, message } = payload || {};
        if (!receiverId || !message || !message.trim()) {
          if (callback) callback({ error: 'Receiver and message are required' });
          return;
        }

        const newMessage = await Message.create({
          senderId: user.id,
          receiverId,
          message: message.trim()
        });

        io.to(receiverId.toString()).emit('messageReceived', newMessage);
        io.to(user.id.toString()).emit('messageReceived', newMessage);

        if (callback) callback({ ok: true });
      } catch (err) {
        if (callback) callback({ error: 'Failed to send message' });
      }
    });

    socket.on('disconnect', () => {
      const sockets = onlineUsers.get(user.id);
      if (sockets) {
        sockets.delete(socket.id);
        if (sockets.size === 0) {
          onlineUsers.delete(user.id);
        }
      }
      broadcastOnlineUsers();
    });
  });
};

module.exports = setupSocket;
