const db = require('../config/db');

class Comment {
  static async create(taskId, userId, commentText) {
    const [result] = await db.query(
      'INSERT INTO comments (task_id, user_id, comment_text) VALUES (?, ?, ?)',
      [taskId, userId, commentText]
    );
    return result.insertId;
  }

  static async findByTask(taskId) {
    const [rows] = await db.query(
      `SELECT comments.*, users.username FROM comments 
       JOIN users ON comments.user_id = users.id 
       WHERE task_id = ?`,
      [taskId]
    );
    return rows;
  }
}

module.exports = Comment;