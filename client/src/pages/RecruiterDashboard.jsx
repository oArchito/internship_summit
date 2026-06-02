// client/src/pages/RecruiterDashboard.jsx

import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api'; // Axios configuration
import { AuthContext } from '../context/AuthContext';

const RecruiterDashboard = () => {
  const { user } = useContext(AuthContext); // Access logged-in recruiter context
  
  // State variables
  const [postings, setPostings] = useState([]); // List of internships created by this recruiter
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Applicant sub-view states
  const [selectedInternship, setSelectedInternship] = useState(null); // Active internship we are viewing applicants for
  const [applicants, setApplicants] = useState([]); // List of applications for the selected internship
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  // 1. Fetch all internship postings from the database
  const fetchPostings = async () => {
    setLoading(true);
    try {
      const response = await api.get('/internships');
      
      // Filter the listings to only show ones posted by this recruiter
      // We check if the recruiterId matches the logged-in user._id
      const myPostings = response.data.filter(
        (post) => post.recruiterId && post.recruiterId._id === user._id
      );
      setPostings(myPostings);
    } catch (error) {
      console.error('Error fetching postings:', error);
      setErrorMsg('Failed to load postings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostings();
  }, [user._id]);

  // 2. Fetch applicants for a specific internship posting
  const handleViewApplicants = async (internship) => {
    setSelectedInternship(internship);
    setLoadingApplicants(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // GET /api/applications/internship/:id
      const response = await api.get(`/applications/internship/${internship._id}`);
      setApplicants(response.data);
    } catch (error) {
      console.error('Error fetching applicants:', error);
      setErrorMsg('Failed to retrieve applicants list');
    } finally {
      setLoadingApplicants(false);
    }
  };

  // 3. Update status for a candidate's application
  const handleStatusChange = async (applicationId, newStatus) => {
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // PUT /api/applications/:id/status
      const response = await api.put(`/applications/${applicationId}/status`, {
        status: newStatus,
      });

      // Update the local state array of applicants so the UI updates instantly
      setApplicants((prevApplicants) =>
        prevApplicants.map((app) =>
          app._id === applicationId ? { ...app, status: response.data.status } : app
        )
      );

      setSuccessMsg('Candidate application status updated successfully!');
    } catch (error) {
      console.error('Error updating status:', error);
      setErrorMsg('Failed to update status');
    }
  };

  // 4. Delete an internship posting
  const handleDeletePosting = async (id) => {
    if (!window.confirm('Are you sure you want to delete this internship posting? This will also remove applicant access.')) {
      return;
    }

    try {
      // DELETE /api/internships/:id
      await api.delete(`/internships/${id}`);
      
      // Update local postings list
      setPostings(postings.filter((post) => post._id !== id));
      setSuccessMsg('Internship posting deleted successfully!');
    } catch (error) {
      console.error('Error deleting posting:', error);
      setErrorMsg('Failed to delete posting');
    }
  };

  // 5. Render loading spinner during API operations
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading your dashboard details...</p>
      </div>
    );
  }

  // 6. View Applicants Sub-Panel Layout
  if (selectedInternship) {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <button onClick={() => setSelectedInternship(null)} className="btn btn-outline" style={{ marginBottom: '1rem', padding: '0.4rem 1rem' }}>
              ← Back to Postings
            </button>
            <h2>Applicants for "{selectedInternship.title}"</h2>
            <p>Review candidate profiles and update their status below.</p>
          </div>
        </div>

        {errorMsg && <div className="alert alert-danger"><span>⚠️ {errorMsg}</span></div>}
        {successMsg && <div className="alert alert-success"><span>✅ {successMsg}</span></div>}

        {loadingApplicants ? (
          <div className="spinner-container">
            <div className="spinner"></div>
          </div>
        ) : applicants.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div>
            <h3>No applicants yet</h3>
            <p>No students have applied to this internship posting yet.</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email Address</th>
                  <th>Applied Date</th>
                  <th>Resume Link</th>
                  <th>Application Status</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((app) => (
                  <tr key={app._id}>
                    <td>{app.studentId ? app.studentId.name : 'N/A'}</td>
                    <td>{app.studentId ? app.studentId.email : 'N/A'}</td>
                    <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                    <td>
                      <a href={app.resumeLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.2rem 0.6rem', fontSize: '0.85rem' }}>
                        View CV ↗
                      </a>
                    </td>
                    <td>
                      {/* Dropdown status changer */}
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                        className="form-control"
                        style={{
                          padding: '0.3rem 0.5rem',
                          fontSize: '0.9rem',
                          width: '180px',
                          display: 'inline-block',
                          backgroundColor: 'var(--bg-main)',
                          borderColor: 'var(--border)'
                        }}
                      >
                        <option value="Applied">Applied</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  // 7. Core Recruiter Postings Dashboard Layout
  return (
    <div>
      {/* Dashboard Summary Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2>Recruiter Dashboard</h2>
          <p>Create, update, and manage your internship postings.</p>
        </div>
        <Link to="/recruiter/post" className="btn btn-success">
          ➕ Post New Internship
        </Link>
      </div>

      {errorMsg && <div className="alert alert-danger"><span>⚠️ {errorMsg}</span></div>}
      {successMsg && <div className="alert alert-success"><span>✅ {successMsg}</span></div>}

      {/* Grid of postings */}
      {postings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
          <h3>No postings yet</h3>
          <p style={{ marginBottom: '1.5rem' }}>You haven't posted any internships. Start hiring today!</p>
          <Link to="/recruiter/post" className="btn btn-primary">
            Create First Posting
          </Link>
        </div>
      ) : (
        <div className="grid-layout">
          {postings.map((post) => (
            <div key={post._id} className="internship-card">
              <div>
                <h3 className="card-title">{post.title}</h3>
                <p className="card-company">{post.company}</p>
                <div className="card-meta">
                  <span>📍 {post.location}</span>
                  <span>⏱️ {post.duration}</span>
                  <span>💰 ₹{post.stipend.toLocaleString()}/m</span>
                </div>
                <p className="card-desc">{post.description}</p>
              </div>

              {/* Actions Grid */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                {/* View applicants button */}
                <button
                  onClick={() => handleViewApplicants(post)}
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                >
                  Applicants
                </button>
                
                {/* Edit posting link */}
                <Link
                  to={`/recruiter/edit/${post._id}`}
                  className="btn btn-outline"
                  style={{ padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                >
                  Edit
                </Link>

                {/* Delete button */}
                <button
                  onClick={() => handleDeletePosting(post._id)}
                  className="btn btn-danger"
                  style={{ padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
