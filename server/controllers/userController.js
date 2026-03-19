const mongoose = require('mongoose');
const User = require('../models/User');
const Message = require('../models/Message');

const getAllUsers = async (req, res) => {
  try {
    const { search } = req.query;
    const query = { _id: { $ne: req.user.id } };

    if (search) {
      query.$or = [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await User.find(query)
      .select('username email role')
      .sort({ createdAt: -1 })
      .lean();

    const unread = await Message.aggregate([
      {
        $match: {
          receiverId: new mongoose.Types.ObjectId(req.user.id),
          isRead: false
        }
      },
      {
        $group: {
          _id: '$senderId',
          count: { $sum: 1 }
        }
      }
    ]);

    const unreadMap = unread.reduce((acc, item) => {
      acc[item._id.toString()] = item.count;
      return acc;
    }, {});

    const usersWithUnread = users.map((user) => ({
      ...user,
      unreadCount: unreadMap[user._id.toString()] || 0
    }));

    return res.json(usersWithUnread);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllUsers };
