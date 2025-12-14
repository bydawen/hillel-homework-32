import { useNavigate } from 'react-router';
import PriorityLabel from '../../components/PriorityLabel/PriorityLabel';
import './ProjectsPage.css';
import { useDispatch, useSelector } from 'react-redux';
import React, {useEffect, useState} from 'react';
import { getProjectsAsync, deleteProjectAsync, updateProjectAsync } from '../../store/features/projects';
import { urls } from '../../common/menu';
import { Button, Table, Flex, Popconfirm } from 'antd';

export default function ProjectsPage() {
  const { data: projects } = useSelector(state => state.projects);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProjectsAsync());
  }, [dispatch]);

  const handleClick = projectId => {
    navigate(`/tasks/${projectId}`);
  }

  const handleDelete = projectId => {
    dispatch(deleteProjectAsync(projectId));
  }

  const handleEdit = (projectId) => {
    navigate(`/projects/${projectId}/edit`);
  }

  const [size] = useState('large');

  const columns = [
    {
      title: 'Project name',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => <PriorityLabel priority={priority} />,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      render: (projectItem) => (
        <Flex gap="small">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(projectItem.id);
            }}
          >
            Edit
          </Button>

          <Popconfirm
            title="Delete this project?"
            okText="Delete"
            cancelText="Cancel"
            onConfirm={(e) => {
              e?.stopPropagation?.();
              handleDelete(projectItem.id);
            }}
            onCancel={(e) => e?.stopPropagation?.()}
          >
            <Button
              danger
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Delete
            </Button>
          </Popconfirm>
        </Flex>
      ),
    },
  ]

  return (
    <div className='ProjectsPage'>
      <div className="add-holder">
        <Button size={size} type="primary" onClick={() => navigate(urls.NEW_PROJECT_URL)}>
          Add Project
        </Button>
      </div>

      <div className='Projects'>
        {projects.length === 0 && <span>No projects available</span>}
        <Table
          rowKey="id"
          columns={columns}
          dataSource={projects}
          onRow={(projectItem) => ({
            onClick: () => handleClick(projectItem.id),
          })}
          pagination={false}
        />
      </div>
    </div>
  )
}
