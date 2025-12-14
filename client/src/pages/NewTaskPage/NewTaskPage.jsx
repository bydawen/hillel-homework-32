import { useEffect, useRef, useState } from 'react';
import { PRIORITIES } from '../../common/priorities';
import { useDispatch, useSelector } from 'react-redux';
import { saveTaskAsync, updateTaskAsync, taskEdit } from '../../store/features/tasks.js';
import { useNavigate, useParams } from 'react-router';
import { Button, Select } from 'antd';

import './NewTaskPage.scss';

export default function NewTaskPage() {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const [priority, setPriority] = useState(Object.keys(PRIORITIES)[0]);
  const navigate = useNavigate();
  const { projectId, taskId } = useParams();

  console.log('Params:', { projectId, taskId });

  const {loaded: isTaskSaved} = useSelector(state => state.tasks);
  const currentEditTask = useSelector(state => state.tasks.data.find(task => task.id === taskId));

  const dispatch = useDispatch();

  const handleSave = () => {
    const title = titleRef.current.value;
    const description = descriptionRef.current.value;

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
      setPriority(currentEditTask.priority);
    }
  }, [currentEditTask]);

  const priorityOptions = Object.entries(PRIORITIES).map(([value, label]) => ({value, label}));

  return (
    <div>
      <h1>
        {taskId ? `Edit ${currentEditTask?.title} Task` : 'Add new Task'}
      </h1>
      <form className="create-form">
        <div className="form-group">
          <input type="text" name="title" placeholder="Enter title" ref={titleRef} />
        </div>
        <div className="form-group">
          <textarea name="description" placeholder="Enter description" ref={descriptionRef}></textarea>
        </div>
        <div>
          <Select
            style={{ width: 200 }}
            options={priorityOptions}
            value={priority}
            onChange={setPriority}
          />
        </div>
        <div>
          <Button htmlType="button" onClick={handleSave}>
            Save
          </Button>
        </div>
      </form>
    </div>
  )
}
