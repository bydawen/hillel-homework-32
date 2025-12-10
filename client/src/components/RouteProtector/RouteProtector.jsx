import React from 'react';
import { useSelector } from "react-redux";
import { Navigate } from 'react-router';

export default function RouteProtector(props) {
  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);

  if (!isAuthorized) {
    return (
      <Navigate to="/login" replace />
    );
  }

  return props.children;
}
