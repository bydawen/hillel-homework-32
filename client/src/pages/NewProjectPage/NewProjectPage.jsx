import { useEffect, useRef, useState } from 'react';
import { PRIORITIES } from '../../common/priorities';
import { useDispatch, useSelector } from 'react-redux';
import { saveProjectAsync, updateProjectAsync, projectsEdit } from '../../store/features/projects';
import { useNavigate, useParams } from 'react-router';
import { urls } from '../../common/menu';
import { Button, Select } from 'antd';

import './NewProjectPage.scss';

export default function NewProjectPage() {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const [priority, setPriority] = useState(Object.keys(PRIORITIES)[0]);
  const navigate = useNavigate();
  const { projectId } = useParams();

  const {loaded: isProjectSaved} = useSelector(state => state.projects);
  const projectEdit = useSelector(state => state.projects.data.find(project => project.id === projectId));

  const dispatch = useDispatch();

  const handleSave = () => {
    const title = titleRef.current.value;
    const description = descriptionRef.current.value;

    if (projectId) {
      dispatch(updateProjectAsync({ id: projectId, title, description, priority }));
    } else {
      dispatch(saveProjectAsync({ title, description, priority }));
    }
  }

  useEffect(() => {
    if (projectsEdit) {
      dispatch(projectsEdit());
    }
  }, []);

  useEffect(() => {
    if (isProjectSaved) {
      navigate(urls.PROJECTS_URL);
    }
  }, [navigate, isProjectSaved]);

  useEffect(() => {
    if (projectEdit) {
      titleRef.current.value = projectEdit.title;
      descriptionRef.current.value = projectEdit.description;
      setPriority(projectEdit.priority);
    }
  }, [projectEdit]);

  const priorityOptions = Object.entries(PRIORITIES).map(([value, label]) => ({value, label}));

  return (
    <div>
      <h1>
        {projectId ? `Edit ${projectEdit?.title} Project` : "Add new Project"}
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

{/* 
[
  [key, value],
  [key, value]
]
*/}