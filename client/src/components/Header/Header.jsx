import { useDispatch, useSelector } from 'react-redux';
import { useLocation, Link } from 'react-router';
import { logout } from '../../store/features/authorization';
import { Tag, Button } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

import Menu from '../Menu/Menu';
import './Header.scss';

export default function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);

  const handleLogout = () => {
    dispatch(logout());
  }

  const isLoginPage = location.pathname === '/login';

  return (
    <div className='Header'>
      <Menu />
      {isAuthorized ?
        <div className="auth-status">
          <Tag className="status-tag status-tag--success">
            <CheckCircleOutlined className="status-tag__icon" />
            <span className="status-tag__text">
              IS LOGGED
            </span>
          </Tag>
          <Button type="primary" onClick={handleLogout}>Logout</Button>
        </div>
        : (!isLoginPage && <Link to="/login" className="auth-login">Login</Link>)
      }
    </div>
  )
}
