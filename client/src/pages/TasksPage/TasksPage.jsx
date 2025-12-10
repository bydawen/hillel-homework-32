import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import './TasksPage.css';
import TaskCard from '../../components/TaskCard/TaskCard';
import { useEffect } from 'react';
import { getTasksAsync, deleteTaskAsync, updateTaskAsync } from '../../store/features/tasks';

export default function TasksPage() {
  const { data: tasks } = useSelector(state => state.tasks);
  const { projectId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTasksAsync(projectId));
  }, [dispatch, projectId]);

  const handleAddTask = () => {
    navigate(`/tasks/${projectId}/new`);
  }

  const handleDeleteTask = (taskId) => {
    dispatch(deleteTaskAsync(taskId));
  }

  const handleEdit = (taskId, taskProjectId) => {
    const currentProjectId = projectId || taskProjectId;
    navigate(`/tasks/${currentProjectId}/${taskId}/edit`);
  }

  return (
    <div>
      {projectId &&
        <button type="button" onClick={handleAddTask}>Add Task</button>
      }

      <div className='TasksPage'>
        {tasks.length === 0 && <span>No tasks available</span>}
        {tasks.map(task => (
          <TaskCard key={task.id} {...task} onDelete={handleDeleteTask} onEdit={handleEdit} />
        ))}
      </div>
    </div>
  )
}