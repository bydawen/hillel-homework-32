import MainPage from "../pages/MainPage/MainPage";
import NewProjectPage from "../pages/NewProjectPage/NewProjectPage";
import ProjectsPage from "../pages/ProjectsPage/ProjectsPage";
import TasksPage from "../pages/TasksPage/TasksPage";
import NewTasksPage from "../pages/NewTaskPage/NewTaskPage";

export const urls = {
  NEW_PROJECT_URL: '/projects/new',
  PROJECTS_URL: '/projects',
  TASKS_URL: '/tasks',
  NEW_TASK_URL: '/tasks/:projectId/new',
};

export const menuItems = [
  {
    path: '/',
    title: 'Main',
    Component: MainPage,
    isRouteProtected: false,
  },
  {
    path: urls.PROJECTS_URL,
    title: 'Projects',
    Component: ProjectsPage,
    isRouteProtected: true,
  },
  {
    path: urls.NEW_PROJECT_URL,
    hideInMenu: true,
    Component: NewProjectPage,
    isRouteProtected: true,
  },
  {
    path: '/tasks',
    title: 'Tasks',
    Component: TasksPage,
    isRouteProtected: true,
  },
  {
    path: '/tasks/:projectId',
    hideInMenu: true,
    Component: TasksPage,
    isRouteProtected: true,
  },
  {
    path: '/projects/:projectId/edit',
    hideInMenu: true,
    Component: NewProjectPage,
    isRouteProtected: true,
  },
  {
    path: urls.NEW_TASK_URL,
    hideInMenu: true,
    Component: NewTasksPage,
    isRouteProtected: true,
  },
  {
    path: '/tasks/:projectId/:taskId/edit',
    hideInMenu: true,
    Component: NewTasksPage,
    isRouteProtected: true,
  }
];
