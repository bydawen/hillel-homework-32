import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { logout } from '../../store/features/authorization';

import Menu from '../Menu/Menu';
import './Header.scss';

export default function Header() {
  const dispatch = useDispatch();
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);

  const handleLogout = () => {
    dispatch(logout());
  }

  return (
    <div className='Header'>
      <Menu />
      {isAuthorized ?
        <div className="auth-status">
          <span>IS LOGGED</span>
          <button type="button" onClick={handleLogout}>logout</button>
        </div>
        : <Link to="/login" className="auth-login">
          Login
        </Link>
      }
    </div>
  )
}
