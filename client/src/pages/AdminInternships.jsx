// client/src/pages/AdminInternships.jsx

import React, { useState, useEffect } from 'react';
import api from '../services/api'; // Central Axios helper

const AdminInternships = () => {
  // State variables
  const [postings, setPostings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // 1. Fetch all internship postings on page load
  const fetchAllPostings = async () => {
    try {
      // GET /api/internships
      const response = await api.get('/internships');
      setPostings(response.data);
    } catch (error) {
      console.error('Error fetching postings:', error);
      setErrorMsg('Failed to load internship listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllPostings();
  }, []);

  // 2. Delete any internship posting (Moderation Action)
  const handleDeletePosting = async (id) => {
    if (!window.confirm('Are you sure you want to delete this internship listing? Applicants will lose access to it.')) {
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');

    try {
      // DELETE /api/internships/:id (Our controller supports Recruiter owner OR Admin)
      const response = await api.delete(`/internships/${id}`);
      
      // Update local postings list to trigger re-render
      setPostings(postings.filter((post) => post._id !== id));
      setSuccessMsg(response.data.message || 'Internship listing deleted successfully!');
    } catch (error) {
      console.error('Error deleting internship:', error);
      setErrorMsg('Failed to delete internship posting');
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading active listings...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2>Manage Internship Listings</h2>
        <p>Audit and moderate active internship opportunities published on the platform.</p>
      </div>

      {/* Alerts */}
      {errorMsg && <div className="alert alert-danger"><span>⚠️ {errorMsg}</span></div>}
      {successMsg && <div className="alert alert-success"><span>✅ {successMsg}</span></div>}

      {/* 3. Listings Table */}
      {postings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)' }}>
          <h3>No active internships found</h3>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Role Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Duration</th>
                <th>Stipend</th>
                <th>Published By</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {postings.map((post) => (
                <tr key={post._id}>
                  {/* Title */}
                  <td style={{ fontWeight: '600' }}>{post.title}</td>
                  {/* Company */}
                  <td>{post.company}</td>
                  {/* Location */}
                  <td>{post.location}</td>
                  {/* Duration */}
                  <td>{post.duration}</td>
                  {/* Stipend */}
                  <td>₹{post.stipend?.toLocaleString()}/month</td>
                  {/* Recruiter Details (Populated from User model) */}
                  <td>
                    {post.recruiterId ? (
                      <div>
                        <div>{post.recruiterId.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {post.recruiterId.email}
                        </div>
                      </div>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Unknown User</span>
                    )}
                  </td>
                  {/* Actions */}
                  <td style={{ textAlign: 'center' }}>
                    <button
                      onClick={() => handleDeletePosting(post._id)}
                      className="btn btn-danger"
                      style={{ padding: '0.3rem 0.8rem', fontSize: '0.85rem' }}
                    >
                      Delete
                    </button>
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

export default AdminInternships;
