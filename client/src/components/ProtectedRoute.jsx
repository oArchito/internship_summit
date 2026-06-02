// client/src/components/ProtectedRoute.jsx

import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// ProtectedRoute Wrapper Component
// Takes 'children' (the component to display if authorized)
// and 'allowedRoles' (optional list of roles that can access this route)
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext); // Access auth state from context

  // 1. If we are still checking local storage for a token, show a loading spinner
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading session, please wait...</p>
      </div>
    );
  }

  // 2. If no user is logged in, redirect them to the Login page
  // We use 'replace' so that they cannot go back to the protected page using the browser back button
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. If the route specifies restricted roles, and the user's role is not allowed
  // Redirect them to the home page (unauthorized access check)
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // 4. If they pass all security checks, render the children components
  return children;
};

export default ProtectedRoute;
