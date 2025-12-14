import { Tag } from 'antd';
import './PriorityLabel.css';

export default function PriorityLabel({priority}) {
  return (
    <Tag className={'PriorityLabel_'+priority}>
      <strong className="tag-text" >{priority}</strong>
    </Tag>
  )
}