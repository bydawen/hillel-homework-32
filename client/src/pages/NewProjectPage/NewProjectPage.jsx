import { useEffect, useRef } from 'react';
import './NewProjectPage.css';
import { PRIORITIES } from '../../common/priorities';
import { useDispatch, useSelector } from 'react-redux';
import { saveProjectAsync, updateProjectAsync, projectsEdit } from '../../store/features/projects';
import { useNavigate, useParams } from 'react-router';
import { urls } from '../../common/menu';

export default function NewProjectPage() {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const priorityRef = useRef();
  const navigate = useNavigate();
  const { projectId } = useParams();

  const {loaded: isProjectSaved} = useSelector(state => state.projects);
  const projectEdit = useSelector(state => state.projects.data.find(project => project.id === projectId));

  const dispatch = useDispatch();

  const handleSave = () => {
    const title = titleRef.current.value;
    const description = descriptionRef.current.value;
    const priority = priorityRef.current.value;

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
      priorityRef.current.value = projectEdit.priority;
    }
  }, [projectEdit]);

  return (
    <div>
      <h1>
        {projectId ? `Edit ${projectEdit?.title} Project` : "Add new Project"}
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

{/* 
[
  [key, value],
  [key, value]
]
*/}