// client/src/components/Navbar.jsx

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext); // Subscribes to global login state and logout function
  const navigate = useNavigate();

  // Helper to handle user logout
  const handleLogout = () => {
    logout(); // Calls context logout (removes local storage, clears state)
    navigate('/'); // Redirects to home page
  };

  // Helper function to return the correct dashboard route based on user role
  const getDashboardRoute = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'recruiter') return '/recruiter';
    return '/student'; // Default is student
  };

  return (
    <nav className="navbar">
      {/* 1. App Logo Branding */}
      <Link to="/" className="nav-brand">
        Intern<span>Summit</span>
      </Link>

      {/* 2. Navigation Action Links */}
      <div className="nav-links">
        {/* Publicly available browse link */}
        <Link to="/internships" className="nav-link">
          Browse Internships
        </Link>

        {user ? (
          // Renders these links if user IS logged in
          <>
            {/* Directs user to their role-specific dashboard page */}
            <Link to={getDashboardRoute()} className="nav-link">
              Dashboard
            </Link>

            {/* Displays a badge showing the user's role */}
            <div className="user-tag">
              Hi, {user.name.split(' ')[0]} <span>({user.role})</span>
            </div>

            {/* Logout button */}
            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
              Logout
            </button>
          </>
        ) : (
          // Renders these links if user is NOT logged in (guest)
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1.2rem' }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
