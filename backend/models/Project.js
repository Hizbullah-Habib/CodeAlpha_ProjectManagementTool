const db = require('../config/db');

class Project {
  static async create(title, description, owner_id) {
    const [result] = await db.query(
      'INSERT INTO projects (title, description, owner_id) VALUES (?, ?, ?)',
      [title, description, owner_id]
    );
    return result.insertId;
  }

  static async findByOwner(owner_id) {
    const [rows] = await db.query('SELECT * FROM projects WHERE owner_id = ?', [owner_id]);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = Project;