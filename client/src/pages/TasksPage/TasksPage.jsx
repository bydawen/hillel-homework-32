import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import './TasksPage.scss';
import TaskCard from '../../components/TaskCard/TaskCard';
import React, {useEffect, useState} from 'react';
import { getTasksAsync, deleteTaskAsync, setSearchText } from '../../store/features/tasks';
import TasksSorting from "../../components/TasksSorting/TasksSorting.jsx";
import { SearchOutlined } from '@ant-design/icons';
import {Input, Space, Alert, Button, Row, Col} from 'antd';

export default function TasksPage() {
  const { data: tasks, searchText } = useSelector(state => state.tasks);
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

  const tasksToShow = tasks.filter(task =>
    (task.title || '').toLowerCase().includes((searchText || '').toLowerCase())
  );

  const [size, setSize] = useState('large');

  return (
    <div>
      {projectId &&
        <div className="add-holder">
          <Button size={size} type="primary" onClick={handleAddTask}>
            Add Task
          </Button>
        </div>
      }

      {tasksToShow.length !== 0 &&
        <TasksSorting />
      }

      {tasks.length !== 0 &&
        <div className="search-holder">
          <Space.Compact size="large" block={true}>
            <Space.Addon>
              <SearchOutlined />
            </Space.Addon>
            <Input placeholder="Search task by title" onChange={(e) => dispatch(setSearchText(e.target.value))} />
          </Space.Compact>
        </div>
      }

      <div className='TasksPage'>
        {tasks.length === 0 &&
          <Alert
            className="large-alert"
            title="No tasks available"
            description="Please, add some!"
            type="warning"
          />
        }

        {tasks.length > 0 && tasksToShow.length === 0 &&
          <Alert
            className="large-alert"
            title="No results found!"
            type="error"
          />
        }

        <Row gutter={[16, 24]}>
          {tasksToShow.map(task => (
            <Col
              key={task.id}
              xs={24}
              sm={12}
              lg={6}
              xl={8}
            >
              <TaskCard key={task.id} {...task} onDelete={handleDeleteTask} onEdit={handleEdit} />
            </Col>
          ))}
        </Row>
      </div>
    </div>
  )
}
