const express = require('express');
const router = express.Router();
const db = require('../config/db');
const verifyToken = require('../middleware/authMiddleware'); // Agar aapke paas auth middleware hai

// Get Logged-in User Profile Route
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    const [users] = await db.query(
      'SELECT id, username, email, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ user: users[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;