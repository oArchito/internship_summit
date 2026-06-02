// client/src/components/Sidebar.jsx

import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useContext(AuthContext); // Fetch logged-in user details to render role-based links

  // If no user is logged in, do not render a sidebar at all
  if (!user) return null;

  return (
    <aside className="sidebar">
      {/* SECTION 1: Links for Student Role */}
      {user.role === 'student' && (
        <>
          <h4 style={{ padding: '0 1rem', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Student Panel
          </h4>
          <NavLink
            to="/student"
            end
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            My Applications
          </NavLink>
          <NavLink
            to="/internships"
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            Browse Internships
          </NavLink>
        </>
      )}

      {/* SECTION 2: Links for Recruiter Role */}
      {user.role === 'recruiter' && (
        <>
          <h4 style={{ padding: '0 1rem', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Recruiter Panel
          </h4>
          <NavLink
            to="/recruiter"
            end
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            My Postings
          </NavLink>
          <NavLink
            to="/recruiter/post"
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            Post Internship
          </NavLink>
          <NavLink
            to="/internships"
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            Browse Listings
          </NavLink>
        </>
      )}

      {/* SECTION 3: Links for Admin Role */}
      {user.role === 'admin' && (
        <>
          <h4 style={{ padding: '0 1rem', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Admin Panel
          </h4>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            Analytics Dashboard
          </NavLink>
          <NavLink
            to="/admin/users"
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            Manage Users
          </NavLink>
          <NavLink
            to="/admin/internships"
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            Manage Postings
          </NavLink>
          <NavLink
            to="/internships"
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            View Live Site
          </NavLink>
        </>
      )}
    </aside>
  );
};

export default Sidebar;
