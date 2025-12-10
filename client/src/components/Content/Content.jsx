import { Route, Routes } from 'react-router';
import './Content.css';
import { menuItems } from '../../common/menu';
import RouteProtector from '../RouteProtector/RouteProtector.jsx';
import AuthForm from '../AuthForm/AuthForm.jsx';

export default function Content() {
  return (
    <Routes>
      {menuItems.map(({ path, Component, isRouteProtected }) => (
        <Route
          key={path} path={path}
          element={
            isRouteProtected ? (
              <RouteProtector>
                <Component />
              </RouteProtector>
            ) : (
              <Component />
            )
          }
        />
      ))}
      <Route path="/login" element={
        <AuthForm />
      } />
    </Routes>
  )
}
