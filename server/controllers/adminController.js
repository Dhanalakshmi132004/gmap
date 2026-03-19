const User = require('../models/User');

const getUsers = async (req, res) => {
  try {
    const { search, role } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) {
      query.role = role;
    }

    const users = await User.find(query)
      .select('username email role createdAt')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ total: users.length, users });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getUsers };
