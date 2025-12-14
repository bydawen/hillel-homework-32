import { menuItems } from '../../common/menu';
import './Menu.scss';
import { Link, useLocation } from 'react-router';
import { useSelector } from "react-redux";

export default function Menu() {
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);
  const location = useLocation();
  const menuItemsToShow = menuItems.filter(item => {
    if (item.hideInMenu) return false;

    return !item.isRouteProtected || isAuthorized;
  });

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <nav>
      <ul className="menu">
        {menuItemsToShow.map(item => (
          <li key={item.path}>
            <Link to={item.path} className={isActive(item.path) ? 'active' : ''}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
