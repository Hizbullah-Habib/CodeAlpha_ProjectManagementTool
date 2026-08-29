const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/add', verifyToken, taskController.addTask);
router.get('/:projectId', verifyToken, taskController.getTasksByProject);
router.put('/:taskId', verifyToken, taskController.updateTaskStatus);
router.delete('/:taskId', verifyToken, taskController.deleteTask);

module.exports = router;