const db = require('../config/db');

// Add Task to Project
exports.addTask = async (req, res) => {
  const { project_id, title, description, assigned_to, status } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO tasks (project_id, title, description, assigned_to, status) VALUES (?, ?, ?, ?, ?)',
      [project_id, title, description || null, assigned_to || null, status || 'Todo']
    );
    res.status(201).json({ 
      message: 'Task added successfully', 
      task: { 
        id: result.insertId, 
        project_id, 
        title, 
        description: description || null, 
        assigned_to: assigned_to || null, 
        status: status || 'Todo' 
      } 
    });
  } catch (err) {
    console.error('Error adding task:', err.message);
    res.status(500).json({ error: err.message });
  }
};

// Get Tasks by Project ID
exports.getTasksByProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const [tasks] = await db.query('SELECT * FROM tasks WHERE project_id = ?', [projectId]);
    res.status(200).json(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err.message);
    res.status(500).json({ error: err.message });
  }
};

// Update Task Status
exports.updateTaskStatus = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body; // 'Todo', 'In Progress', 'Done'

  try {
    const [result] = await db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, taskId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task status updated successfully' });
  } catch (err) {
    console.error('Error updating task status:', err.message);
    res.status(500).json({ error: err.message });
  }
};

// Delete Task (with cascading comments cleanup to prevent foreign key errors)
exports.deleteTask = async (req, res) => {
  const { taskId } = req.params;

  try {
    // Delete associated comments first to resolve foreign key constraints
    await db.query('DELETE FROM comments WHERE task_id = ?', [taskId]);

    // Then delete the task itself
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [taskId]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task and associated comments deleted successfully' });
  } catch (err) {
    console.error('Error deleting task:', err.message);
    res.status(500).json({ error: err.message });
  }
};