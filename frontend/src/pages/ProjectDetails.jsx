import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import CommentSection from '../components/CommentSection';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskStatus, setTaskStatus] = useState('Todo');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const token = localStorage.getItem('token');

        // Fetch project details
        const res = await API.get(`/projects/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProject(res.data.project || res.data);

        // Fetch project tasks
        const taskRes = await API.get(`/tasks/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTasks(taskRes.data.tasks || taskRes.data || []);
      } catch (err) {
        console.error('Error fetching project:', err);
        setError('Failed to load project details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [id]);

  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!taskTitle.trim()) return;

    try {
      const token = localStorage.getItem('token');

      const res = await API.post(
        '/tasks/add',
        {
          project_id: id,
          title: taskTitle,
          status: taskStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const newTask = res.data.task || {
        id: res.data.id || Date.now(),
        project_id: id,
        title: taskTitle,
        status: taskStatus,
      };

      setTasks((prevTasks) => [...prevTasks, newTask]);
      setTaskTitle('');
      setTaskStatus('Todo');
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await API.put(
        `/tasks/${taskId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        )
      );
    } catch (err) {
      console.error('Error updating task status:', err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      await API.delete(`/tasks/${taskId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    } catch (err) {
      if (err.response?.status === 404) {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
      } else {
        console.error('Error deleting task:', err);
      }
    }
  };

  if (loading) {
    return (
      <div
        style={{
          padding: '40px',
          textAlign: 'center',
        }}
      >
        Loading board...
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        backgroundColor: '#f3f4f6',
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Navbar />

        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '32px',
          }}
        >
          {/* Back Button */}
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              marginBottom: '16px',
              background: 'none',
              border: 'none',
              color: '#2563eb',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            &larr; Back to Dashboard
          </button>

          {/* Error Message */}
          {error && (
            <div
              style={{
                color: '#ef4444',
                marginBottom: '16px',
              }}
            >
              {error}
            </div>
          )}

          {/* Project Information */}
          <div
            style={{
              backgroundColor: '#fff',
              padding: '24px',
              borderRadius: '8px',
              marginBottom: '24px',
              border: '1px solid #e5e7eb',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#1f2937',
                marginBottom: '8px',
              }}
            >
              {project?.title || 'Project Board'}
            </h2>

            <p
              style={{
                color: '#6b7280',
                margin: 0,
              }}
            >
              {project?.description || 'Manage your project tasks below.'}
            </p>
          </div>

          {/* Add Task Form with Status Dropdown */}
          <form
            onSubmit={handleAddTask}
            style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <input
              type="text"
              placeholder="Enter new task title..."
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                outline: 'none',
              }}
            />

            <select
              value={taskStatus}
              onChange={(e) => setTaskStatus(e.target.value)}
              style={{
                padding: '10px 14px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                backgroundColor: '#fff',
                cursor: 'pointer',
              }}
            >
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>

            <button
              type="submit"
              style={{
                backgroundColor: '#2563eb',
                color: '#fff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Add Task
            </button>
          </form>

          {/* Kanban Columns */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px',
            }}
          >
            {['Todo', 'In Progress', 'Done'].map((status) => (
              <div
                key={status}
                style={{
                  backgroundColor: '#f9fafb',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '16px',
                  minHeight: '300px',
                }}
              >
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 'bold',
                    color: '#374151',
                    marginBottom: '16px',
                    borderBottom: '2px solid #e5e7eb',
                    paddingBottom: '8px',
                  }}
                >
                  {status}
                </h3>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  {tasks
                    .filter((task) => (task.status || 'Todo') === status)
                    .map((task) => (
                      <div
                        key={task.id}
                        style={{
                          backgroundColor: '#fff',
                          padding: '12px',
                          borderRadius: '6px',
                          border: '1px solid #e5e7eb',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        }}
                      >
                        <p
                          style={{
                            fontSize: '14px',
                            color: '#1f2937',
                            fontWeight: '500',
                            marginBottom: '10px',
                          }}
                        >
                          {task.title}
                        </p>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <select
                            value={task.status || 'Todo'}
                            onChange={(e) =>
                              handleStatusChange(task.id, e.target.value)
                            }
                            style={{
                              padding: '4px 6px',
                              borderRadius: '4px',
                              border: '1px solid #d1d5db',
                              fontSize: '12px',
                              backgroundColor: '#fff',
                            }}
                          >
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            style={{
                              backgroundColor: '#ef4444',
                              color: '#fff',
                              border: 'none',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              cursor: 'pointer',
                            }}
                          >
                            Delete
                          </button>
                        </div>

                        {/* Comment Section Added Here */}
                        <div style={{ marginTop: '12px', borderTop: '1px solid #f3f4f6', paddingTop: '8px' }}>
                          <CommentSection taskId={task.id} />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProjectDetails;