const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/:taskId', verifyToken, commentController.addComment);
router.get('/:taskId', verifyToken, commentController.getCommentsByTask);

module.exports = router;