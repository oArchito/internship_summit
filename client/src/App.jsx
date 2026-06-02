// client/src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

// Import Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import PostInternship from './pages/PostInternship';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminInternships from './pages/AdminInternships';
import InternshipList from './pages/InternshipList';
import InternshipDetails from './pages/InternshipDetails';

function App() {
  return (
    <div className="app-container">
      {/* 1. Global Navigation header (always visible) */}
      <Navbar />

      {/* 2. Main Body: contains Sidebar navigation and active route content */}
      <div className="main-content">
        {/* Sidebar renders role-based tabs when logged in; returns null when logged out */}
        <Sidebar />

        {/* Dynamic page container */}
        <main className="page-body">
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/internships" element={<InternshipList />} />
            <Route path="/internships/:id" element={<InternshipDetails />} />

            {/* PROTECTED STUDENT ROUTES */}
            <Route
              path="/student"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />

            {/* PROTECTED RECRUITER ROUTES */}
            <Route
              path="/recruiter"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/post"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <PostInternship />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/edit/:id"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <PostInternship />
                </ProtectedRoute>
              }
            />

            {/* PROTECTED ADMIN ROUTES */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/internships"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminInternships />
                </ProtectedRoute>
              }
            />

            {/* 404 Fallback page for invalid client-side URLs */}
            <Route
              path="*"
              element={
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                  <h2>Page Not Found (404)</h2>
                  <p style={{ marginTop: '1rem' }}>The page you are looking for does not exist.</p>
                  <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
                    Go to Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

// Inline Link import for 404 fallback page to keep code self-contained
import { Link } from 'react-router-dom';

export default App;
