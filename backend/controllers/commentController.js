const db = require('../config/db');

exports.addComment = async (req, res) => {
  const { taskId } = req.params;
  const { comment_text } = req.body;
  
  // Safely extract user ID from authenticated request
  const userId = req.user ? (req.user.id || req.user.userId) : null;

  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized: User authentication missing' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO comments (task_id, user_id, comment_text) VALUES (?, ?, ?)',
      [taskId, userId, comment_text]
    );
    res.status(201).json({ message: 'Comment added successfully', commentId: result.insertId });
  } catch (err) {
    console.error('MySQL Error in addComment:', err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.getCommentsByTask = async (req, res) => {
  const { taskId } = req.params;

  try {
    const [comments] = await db.query(
      `SELECT comments.*, users.username FROM comments 
       JOIN users ON comments.user_id = users.id 
       WHERE task_id = ? ORDER BY comments.created_at ASC`,
      [taskId]
    );
    res.status(200).json(comments);
  } catch (err) {
    console.error('MySQL Error in getCommentsByTask:', err.message);
    res.status(500).json({ error: err.message });
  }
};