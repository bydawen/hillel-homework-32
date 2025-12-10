import PriorityLabel from '../PriorityLabel/PriorityLabel';
import './ProjectCard.css';

export default function ProjectCard({ id, title, description, priority, onClick, onDelete, onEdit }) {
  const handleClick = () => {
    onClick && onClick(id);
  }

  const handleDelete = () => {
    onDelete && onDelete(id);
  }

  const handleEdit = () => {
    onEdit && onEdit(id);
  }

  return (
    <div className='ProjectCard' onClick={handleClick}>
      <h3>{title}</h3>
      <PriorityLabel priority={priority} />
      <p>
        {description}
      </p>
      <div className="buttons-holder">
        <button onClick={(e) => {e.stopPropagation(); handleEdit()}}>
          Edit
        </button>
        <button onClick={(e) => {e.stopPropagation(); handleDelete()}}>
          Delete
        </button>
      </div>
    </div>
  )
}