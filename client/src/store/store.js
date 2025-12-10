import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from './features/projects';
import tasksReducer from './features/tasks';
import authorizationReducer from './features/authorization';

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    tasks: tasksReducer,
    authorization: authorizationReducer,
  },
});
