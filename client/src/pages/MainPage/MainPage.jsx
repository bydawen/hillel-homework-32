import { useSelector } from 'react-redux';
import { Link } from 'react-router';

import './MainPage.scss';

export default function MainPage() {
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);

  return (
    isAuthorized ? (
        <div>MainPage</div>
    ) : (
      <div className="non-authorized-page">
        <h1>Please, log in!</h1>
        <Link to="/login" className="auth-login">Login</Link>
      </div>
    )
  )
}