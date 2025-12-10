import { menuItems } from '../../common/menu';
import './Menu.css';
import { Link } from 'react-router';
import { useSelector } from "react-redux";

export default function Menu() {
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);
  const menuItemsToShow = menuItems.filter(item => {
    if (item.hideInMenu) return false;

    return !item.isRouteProtected || isAuthorized;
  });

  return (
    <nav>
      <ul>
        {menuItemsToShow.map(item => (
          <li key={item.path}>
            <Link to={item.path}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
