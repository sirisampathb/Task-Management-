import { Link } from 'react-router-dom';

const TaskCard = ({ task, onDelete }) => {
  return (
    <article className="task-card">
      <div className="task-card-head">
        <div>
          <h2>{task.title}</h2>
          <p className="task-meta">
            <span>{task.priority}</span>
            <span>{task.status}</span>
            {task.dueDate && <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>}
          </p>
        </div>
      </div>
      <p className="task-description">{task.description || 'No description yet.'}</p>
      <div className="task-card-actions">
        <Link to={`/tasks/${task._id}/edit`} className="button button-sm button-secondary">
          Edit
        </Link>
        <button className="button button-sm button-danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
