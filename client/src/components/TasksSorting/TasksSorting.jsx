import React, {useState} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSortType,  } from '../../store/features/tasks';

import './TasksSorting.scss';
import {Button} from "antd";

export default function TasksSorting() {
  const { sortBy, sortDirection } = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const sortOptions = [
    { value: 'title', label: 'Title' },
    { value: 'priority', label: 'Priority' },
    { value: 'projectId', label: 'Project' },
  ];

  const [size, setSize] = useState('large');

  return (
    <div className="sorting-holder">
      <h3 className="sorting-title">
        Sort by:
      </h3>
      <ul className="sorting">
        {sortOptions.map(({ value, label }) => (
          <li key={value}>
            <Button variant="outlined" size={size} onClick={() => dispatch(setSortType(value))} className={sortBy === value ? 'active' : ''}>
              {label}
              {sortBy === value && (
                <b>{sortDirection === 'asc' ? '\u2193' : '\u2191'}</b>
              )}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
