import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../auth/AuthProvider';
import TaskCard from '../components/TaskCard';

const statusOptions = ['all', 'todo', 'in progress', 'done'];

const TaskDashboard = () => {
  const auth = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load tasks.');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return filter === 'all' ? tasks : tasks.filter((task) => task.status === filter);
  }, [filter, tasks]);

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm('Delete this task permanently?');
    if (!confirmed) {
      return;
    }
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((current) => current.filter((task) => task._id !== taskId));
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete task.');
    }
  };

  const handleSignOut = () => {
    auth.signOut();
  };

  const counts = {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === 'todo').length,
    inProgress: tasks.filter((task) => task.status === 'in progress').length,
    done: tasks.filter((task) => task.status === 'done').length,
  };

  return (
    <main className="page-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Welcome back, {auth.user?.name}</p>
          <h1>Your tasks</h1>
        </div>
        <div className="header-actions">
          <button className="button button-secondary" onClick={handleSignOut}>
            Sign out
          </button>
          <Link to="/tasks/new" className="button button-primary">
            New task
          </Link>
        </div>
      </header>

      <section className="dashboard-meta">
        <div className="stat-card">
          <span>Total</span>
          <strong>{counts.total}</strong>
        </div>
        <div className="stat-card">
          <span>To do</span>
          <strong>{counts.todo}</strong>
        </div>
        <div className="stat-card">
          <span>In progress</span>
          <strong>{counts.inProgress}</strong>
        </div>
        <div className="stat-card">
          <span>Done</span>
          <strong>{counts.done}</strong>
        </div>
      </section>

      <section className="filter-row">
        <div className="button-group">
          {statusOptions.map((status) => (
            <button
              key={status}
              className={`filter-button ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      {error && <p className="form-error">{error}</p>}

      <section className="task-grid">
        {loading ? (
          <p>Loading tasks…</p>
        ) : filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard key={task._id} task={task} onDelete={() => handleDelete(task._id)} />
          ))
        ) : (
          <div className="empty-state">
            <h2>No tasks found</h2>
            <p>Create a new task to keep your plan moving forward.</p>
            <Link to="/tasks/new" className="button button-primary">
              Add your first task
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default TaskDashboard;
