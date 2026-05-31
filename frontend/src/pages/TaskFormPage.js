import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const statusOptions = ['todo', 'in progress', 'done'];
const priorityOptions = ['low', 'medium', 'high'];

const TaskFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const editing = Boolean(id);

  useEffect(() => {
    if (!id) {
      return;
    }

    const loadTask = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/tasks/${id}`);
        setTask({
          title: response.data.title,
          description: response.data.description || '',
          status: response.data.status,
          priority: response.data.priority,
          dueDate: response.data.dueDate ? response.data.dueDate.slice(0, 10) : '',
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load task.');
      }
      setLoading(false);
    };

    loadTask();
  }, [id]);

  const handleChange = (event) => {
    setTask({ ...task, [event.target.name]: event.target.value });
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!task.title.trim()) {
      setError('Task title is required.');
      return;
    }

    try {
      setLoading(true);
      if (editing) {
        await api.put(`/tasks/${id}`, task);
      } else {
        await api.post('/tasks', task);
      }
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save task.');
    }
    setLoading(false);
  };

  return (
    <main className="page-shell">
      <section className="form-panel">
        <div className="form-header">
          <div>
            <p className="eyebrow">Task manager</p>
            <h1>{editing ? 'Edit task' : 'Create task'}</h1>
          </div>
          <button className="button button-secondary" onClick={() => navigate('/tasks')}>
            Back to list
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" value={task.title} onChange={handleChange} required />
          </label>
          <label>
            Description
            <textarea name="description" value={task.description} onChange={handleChange} rows="4" />
          </label>

          <div className="form-grid">
            <label>
              Status
              <select name="status" value={task.status} onChange={handleChange}>
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Priority
              <select name="priority" value={task.priority} onChange={handleChange}>
                {priorityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Due date
              <input name="dueDate" type="date" value={task.dueDate} onChange={handleChange} />
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? 'Saving…' : editing ? 'Update task' : 'Create task'}
          </button>
        </form>
      </section>
    </main>
  );
};

export default TaskFormPage;
