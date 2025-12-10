import express, { response } from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { projectsMock } from './mockData/projects.js';
import { tasksData } from './mockData/tasks.js';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/projects', (request, response) => {
  return response.json(projectsMock);
});

app.post('/projects', (request, response) => {
  const data = request.body;
  const newProject = {
    id: uuidv4(),
    ...data,
  };
  projectsMock.push(newProject);
  return response.send(newProject);
})

app.get('/tasks', (request, response) => {
  return response.json(tasksData);
});

app.get('/tasks/:projectId', (request, response) => {
  const { projectId } = request.params;
  const filtered = tasksData.filter((t) => t.projectId === projectId);
  return response.json(filtered);
});

app.post('/tasks', (request, response) => {
  const data = request.body;
  const newTask = {
    id: uuidv4(),
    ...data,
  };
  tasksData.push(newTask);
  return response.json(newTask);
});

app.delete('/projects/:projectId', (request, response) => {
  const { projectId } = request.params;
  const index = projectsMock.findIndex((project) => project.id === projectId);

  if (index !== -1) {
    projectsMock.splice(index, 1);
  }

  return response.json({ status: 'deleted' });
});

app.delete('/tasks/:taskId', (request, response) => {
  const { taskId } = request.params;
  const index = tasksData.findIndex((task) => task.id === taskId);

  if (index !== -1) {
    tasksData.splice(index, 1);
  }

  return response.json({ status: 'deleted' });
});

app.patch('/projects/:projectId', (request, response) => {
  const { projectId } = request.params;
  const { title } = request.body;
  const { description } = request.body;
  const project = projectsMock.find((project) => project.id === projectId);

  if (project) {
    if (title) {
      project.title = title;
    }

    if (description) {
      project.description = description;
    }

    return response.json(project);
  }

  return response.status(404).json({ error: 'Project not found' });
});

app.patch('/tasks/:taskId', (request, response) => {
  const { taskId } = request.params;
  const { title } = request.body;
  const { description } = request.body;
  const { priority } = request.body;
  const task = tasksData.find((task) => task.id === taskId);

  if (task) {
    if (title) {
      task.title = title;
    }

    if (description) {
      task.description = description;
    }

    if (priority) {
      task.priority = priority;
    }

    return response.json(task);
  }

  return response.status(404).json({ error: 'Task not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});