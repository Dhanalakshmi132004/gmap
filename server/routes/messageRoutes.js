const express = require('express');
const { getMessages, createMessage } = require('../controllers/messageController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:userId', authMiddleware, getMessages);
router.post('/', authMiddleware, createMessage);

module.exports = router;
