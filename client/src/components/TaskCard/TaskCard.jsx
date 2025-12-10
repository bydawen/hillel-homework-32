import PriorityLabel from '../PriorityLabel/PriorityLabel';
import './TaskCard.css';

export default function TaskCard({ id, title, description, priority, projectId, onDelete, onEdit }) {
  const handleDelete = () => {
    onDelete && onDelete(id);
  };

  const handleEdit = () => {
    onEdit && onEdit(id, projectId);
  };

  return (
    <div className='TaskCard'>
      <h3>{title}</h3>
      <PriorityLabel priority={priority} />
      <p>
        {description.slice(0, 100)}
      </p>
      <div className="buttons-holder">
        <button type="button" onClick={handleEdit}>
          Edit
        </button>
        <button type="button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  )
}
