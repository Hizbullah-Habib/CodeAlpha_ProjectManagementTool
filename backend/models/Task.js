const db = require('../config/db');

class Task {
  static async create(project_id, title, description, assigned_to) {
    const [result] = await db.query(
      'INSERT INTO tasks (project_id, title, description, assigned_to) VALUES (?, ?, ?, ?)',
      [project_id, title, description, assigned_to || null]
    );
    return result.insertId;
  }

  static async findByProject(project_id) {
    const [rows] = await db.query('SELECT * FROM tasks WHERE project_id = ?', [project_id]);
    return rows;
  }

  static async updateStatus(taskId, status) {
    await db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, taskId]);
  }
}

module.exports = Task;