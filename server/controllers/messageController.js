const Message = require('../models/Message');

const getMessages = async (req, res) => {
  try {
    const otherUserId = req.params.userId;
    const myId = req.user.id;

    await Message.updateMany(
      { senderId: otherUserId, receiverId: myId, isRead: false },
      { $set: { isRead: true } }
    );

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: myId }
      ]
    })
      .sort({ createdAt: 1 })
      .lean();

    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
};

const createMessage = async (req, res) => {
  try {
    const { receiverId, message } = req.body;
    const senderId = req.user.id;

    if (!receiverId || !message || !message.trim()) {
      return res.status(400).json({ message: 'Receiver and message are required' });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      message: message.trim()
    });

    const io = req.app.get('io');
    if (io) {
      io.to(receiverId.toString()).emit('messageReceived', newMessage);
      io.to(senderId.toString()).emit('messageReceived', newMessage);
    }

    return res.status(201).json(newMessage);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getMessages, createMessage };
