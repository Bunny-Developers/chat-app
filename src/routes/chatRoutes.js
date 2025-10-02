const express = require('express');
const ChatController = require('../controllers/chatController');

const router = express.Router();
const chatController = new ChatController();

router.post('/messages', chatController.sendMessage.bind(chatController));
router.get('/messages', chatController.getMessages.bind(chatController));

module.exports = router;