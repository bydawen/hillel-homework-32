import {useState} from "react";
import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import { Button, Result } from 'antd';

import './MainPage.scss';

export default function MainPage() {
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);
  const [size, setSize] = useState('large');

  return (
    isAuthorized ? (
      <Result
        status="success"
        title="Successfully logged!!"
        subTitle="Now you can go to the projects page or tasks list!"
        extra={[
          <Button size={size} shape="round" href="/projects">
            Projects
          </Button>,
          <Button size={size} shape="round" href="/tasks">
            Task list
          </Button>
        ]}
      />
    ) : (
      <div className="non-authorized-page">
        <h1>Please, log in!</h1>
        <Link to="/login" className="auth-login">Login</Link>
      </div>
    )
  )
}