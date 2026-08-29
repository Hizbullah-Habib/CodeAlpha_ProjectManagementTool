const db = require('../config/db');

exports.createProject = async (req, res) => {
  const { title, description } = req.body;
  const owner_id = req.user.id;

  try {
    const [result] = await db.query(
      'INSERT INTO projects (title, description, owner_id) VALUES (?, ?, ?)',
      [title, description, owner_id]
    );
    res.status(201).json({ message: 'Project created successfully', projectId: result.insertId });
  } catch (err) {
    console.error('Error creating project:', err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.getProjects = async (req, res) => {
  const owner_id = req.user.id;

  try {
    const [projects] = await db.query('SELECT * FROM projects WHERE owner_id = ?', [owner_id]);
    res.status(200).json(projects);
  } catch (err) {
    console.error('Error fetching projects:', err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.getProjectById = async (req, res) => {
  const projectId = req.params.id;
  const owner_id = req.user.id;

  try {
    const [projects] = await db.query('SELECT * FROM projects WHERE id = ? AND owner_id = ?', [projectId, owner_id]);
    if (projects.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    let tasks = [];
    try {
      const [taskRows] = await db.query('SELECT * FROM tasks WHERE project_id = ?', [projectId]);
      tasks = taskRows;
    } catch (taskErr) {
      tasks = [];
    }

    res.status(200).json({ project: projects[0], tasks });
  } catch (err) {
    console.error('Error fetching project details:', err.message);
    res.status(500).json({ error: err.message });
  }
};

// Update Project
exports.updateProject = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const owner_id = req.user.id;

  try {
    const [result] = await db.query(
      'UPDATE projects SET title = ?, description = ? WHERE id = ? AND owner_id = ?',
      [title, description, id, owner_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }

    res.status(200).json({ message: 'Project updated successfully' });
  } catch (err) {
    console.error('Error updating project:', err.message);
    res.status(500).json({ error: err.message });
  }
};

// Delete Project (with transaction-safe cascading cleanup and ownership check)
exports.deleteProject = async (req, res) => {
  const { id } = req.params;
  const owner_id = req.user.id;

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [projects] = await connection.query('SELECT * FROM projects WHERE id = ? AND owner_id = ?', [id, owner_id]);
    if (projects.length === 0) {
      await connection.release();
      return res.status(404).json({ error: 'Project not found' });
    }

    await connection.query(
      'DELETE comments FROM comments JOIN tasks ON comments.task_id = tasks.id WHERE tasks.project_id = ?',
      [id]
    );

    await connection.query('DELETE FROM tasks WHERE project_id = ?', [id]);
    await connection.query('DELETE FROM projects WHERE id = ?', [id]);

    await connection.commit();
    connection.release();

    res.status(200).json({ message: 'Project and all related tasks/comments deleted successfully' });
  } catch (err) {
    await connection.rollback();
    connection.release();

    console.error('Error deleting project:', err.message);
    res.status(500).json({ error: err.message });
  }
};