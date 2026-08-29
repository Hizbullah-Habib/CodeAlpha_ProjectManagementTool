const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Register Route -> POST /api/auth/register
router.post('/register', authController.register);

// Login Route -> POST /api/auth/login
router.post('/login', authController.login);

module.exports = router;