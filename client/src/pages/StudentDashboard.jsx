// client/src/pages/StudentDashboard.jsx

import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api'; // Centralized Axios instance
import { AuthContext } from '../context/AuthContext';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext); // Access logged-in student details
  const [applications, setApplications] = useState([]); // Stores the list of student applications
  const [loading, setLoading] = useState(true); // Manages loading spinner state
  const [errorMsg, setErrorMsg] = useState(''); // Stores server error messages

  // 1. Fetch student applications on component mount
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Call the GET endpoint /api/applications/student
        const response = await api.get('/applications/student');
        setApplications(response.data);
      } catch (error) {
        console.error('Error fetching applications:', error);
        setErrorMsg('Failed to load applications. Please try again.');
      } finally {
        setLoading(false); // Disable spinner
      }
    };

    fetchApplications();
  }, []);

  // 2. Helper function to return the correct CSS class for status badges
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Applied':
        return 'badge badge-applied';
      case 'Under Review':
        return 'badge badge-review';
      case 'Interview Scheduled':
        return 'badge badge-interview';
      case 'Selected':
        return 'badge badge-selected';
      case 'Rejected':
        return 'badge badge-rejected';
      default:
        return 'badge';
    }
  };

  // 3. Render loading spinner during API call
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Fetching your applications, please wait...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Dashboard Welcome Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2>Welcome Back, {user?.name}!</h2>
        <p>Track your internship applications and status updates below.</p>
      </div>

      {/* Render error alert if fetching failed */}
      {errorMsg && (
        <div className="alert alert-danger">
          <span>⚠️ {errorMsg}</span>
        </div>
      )}

      {/* 4. Display applications table, or a placeholder if list is empty */}
      {applications.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
          <h3>No applications yet</h3>
          <p style={{ marginBottom: '1.5rem' }}>You haven't applied to any internships. Start browsing listings to apply!</p>
          <Link to="/internships" className="btn btn-primary">
            Browse Internships
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Internship Role</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Resume</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {/* Loop through each application and render a table row */}
              {applications.map((app) => (
                <tr key={app._id}>
                  {/* Internship title with a link to view details */}
                  <td>
                    {app.internshipId ? (
                      <Link to={`/internships/${app.internshipId._id}`} style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
                        {app.internshipId.title}
                      </Link>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Deleted Internship</span>
                    )}
                  </td>
                  {/* Company Name */}
                  <td>{app.internshipId ? app.internshipId.company : 'N/A'}</td>
                  {/* Applied Date formatted to locale standard */}
                  <td>{new Date(app.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  {/* Link to resume */}
                  <td>
                    <a href={app.resumeLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.2rem 0.6rem', fontSize: '0.85rem' }}>
                      View CV ↗
                    </a>
                  </td>
                  {/* Status badge */}
                  <td>
                    <span className={getStatusBadgeClass(app.status)}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
