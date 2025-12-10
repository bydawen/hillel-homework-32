import { useEffect, useRef } from 'react';
import './NewTaskPage.css';
import { PRIORITIES } from '../../common/priorities';
import { useDispatch, useSelector } from 'react-redux';
import { saveTaskAsync, updateTaskAsync, taskEdit } from '../../store/features/tasks.js';
import { useNavigate, useParams } from 'react-router';
import { urls } from '../../common/menu';

export default function NewTaskPage() {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const priorityRef = useRef();
  const navigate = useNavigate();
  const { projectId, taskId } = useParams();

  console.log('Params:', { projectId, taskId });

  const {loaded: isTaskSaved} = useSelector(state => state.tasks);
  const currentEditTask = useSelector(state => state.tasks.data.find(task => task.id === taskId));

  const dispatch = useDispatch();

  const handleSave = () => {
    const title = titleRef.current.value;
    const description = descriptionRef.current.value;
    const priority = priorityRef.current.value;

    if (taskId) {
      dispatch(updateTaskAsync({ id: taskId, title, description, priority }));
    } else {
      dispatch(saveTaskAsync({ title, description, priority, projectId }));
    }
  }

  useEffect(() => {
    if (taskEdit) {
      dispatch(taskEdit());
    }
  }, []);

  useEffect(() => {
    if (isTaskSaved) {
      navigate(-1);
    }
  }, [navigate, isTaskSaved]);

  useEffect(() => {
    if (currentEditTask) {
      titleRef.current.value = currentEditTask.title;
      descriptionRef.current.value = currentEditTask.description;
      priorityRef.current.value = currentEditTask.priority;
    }
  }, [currentEditTask]);

  return (
    <div>
      <h1>
        {taskId ? `Edit ${currentEditTask?.title} Task` : 'Add new Task'}
      </h1>
      <form>
        <div>
          <input type="text" name="title" placeholder="Enter title" ref={titleRef} />
        </div>
        <div>
          <textarea name="description" placeholder="Enter description" ref={descriptionRef}></textarea>
        </div>
        <div>
          <select name="priority" ref={priorityRef}>
            {Object.entries(PRIORITIES).map(([key, value]) => (
              <option key={key} value={key}>{value}</option>
            ))}
          </select>
        </div>
        <div>
          <button type="button" onClick={handleSave}>Save</button>
        </div>
      </form>
    </div>
  )
}
