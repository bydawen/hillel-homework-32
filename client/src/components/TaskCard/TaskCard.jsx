import PriorityLabel from '../PriorityLabel/PriorityLabel';
import { Card, Typography, Popconfirm, Tooltip, Badge } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

import './TaskCard.scss';

const { Paragraph } = Typography;

export default function TaskCard({ id, title, description, priority, projectId, onDelete, onEdit }) {
  const priorityLabel = (p) => {
    switch (p) {
      case 'HIGH': return 'red';
      case 'MEDIUM': return 'orange';
      case 'LOW': return 'blue';
      default: return 'red';
    }
  };

  return (
    <Badge.Ribbon text={priority} color={priorityLabel(priority)}>
      <Card
        className="TaskCard"
        title={title}
        variant="outlined"
        hoverable
        actions={[
          <Tooltip title="Edit task">
            <EditOutlined key="edit" onClick={() => onEdit && onEdit(id, projectId)} style={{ color: 'limegreen' }} />
          </Tooltip>,
          <Popconfirm
            title="Delete task"
            description="Are you sure you want to delete this task?"
            onConfirm={() => onDelete && onDelete(id)}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined key="delete" style={{ color: 'tomato' }} />
          </Popconfirm>,
        ]}
      >
        <div style={{ minHeight: '60px' }}>
          <Paragraph
            ellipsis={{
              rows: 3,
              expandable: true,
              symbol: 'more'
            }}
            style={{ color: 'rgba(255, 255, 255, 0.65)' }}
          >
            {description}
          </Paragraph>
        </div>
      </Card>
    </Badge.Ribbon>
  );
}
