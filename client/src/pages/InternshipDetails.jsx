// client/src/pages/InternshipDetails.jsx

import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api'; // Axios configured instance
import { AuthContext } from '../context/AuthContext';

const InternshipDetails = () => {
  const { id } = useParams(); // Extract the internship ID from the URL path
  const { user } = useContext(AuthContext); // Access global user context
  const navigate = useNavigate();

  // State variables
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Application form states
  const [resumeLink, setResumeLink] = useState('');
  const [applying, setApplying] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // 1. Fetch internship details on component mount
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        // GET /api/internships/:id
        const response = await api.get(`/internships/${id}`);
        setInternship(response.data);
      } catch (error) {
        console.error('Error fetching details:', error);
        setErrorMsg('Failed to load internship specifications');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  // 2. Form Submit Handler: Submit resume application
  const handleApply = async (e) => {
    e.preventDefault(); // Prevent page refresh
    setErrorMsg('');
    setAppliedSuccess(false);

    if (!resumeLink) {
      return setErrorMsg('Please enter a link to your resume');
    }

    setApplying(true); // Disable apply button

    try {
      // POST /api/applications
      await api.post('/applications', {
        internshipId: id,
        resumeLink,
      });

      setAppliedSuccess(true);
      setResumeLink(''); // Reset input
    } catch (error) {
      console.error('Application submission error:', error);
      const msg =
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Failed to submit application';
      setErrorMsg(msg);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading posting details...</p>
      </div>
    );
  }

  if (!internship) {
    return (
      <div style={{ maxWidth: '800px', margin: '2rem auto', textAlign: 'center' }}>
        <h2>Posting Not Found</h2>
        <p>The internship listing you are looking for does not exist or has been deleted.</p>
        <Link to="/internships" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Back to Listings
        </Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      {/* 3. Details Header */}
      <div className="details-header">
        <Link to="/internships" className="btn btn-outline" style={{ marginBottom: '1.5rem', padding: '0.4rem 1rem' }}>
          ← Back to Listings
        </Link>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.3rem' }}>{internship.title}</h1>
        <h3 style={{ color: 'var(--primary)', marginBottom: '0.8rem' }}>{internship.company}</h3>
        
        {/* Recruiter profile banner info */}
        {internship.recruiterId && (
          <p style={{ fontSize: '0.85rem' }}>
            Posted by: <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>{internship.recruiterId.name}</span> ({internship.recruiterId.email})
          </p>
        )}
      </div>

      {/* 4. Metadata Details Grid */}
      <div className="details-meta-grid">
        <div className="meta-item">
          <span className="meta-label">Location</span>
          <span className="meta-value">📍 {internship.location}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Duration</span>
          <span className="meta-value">⏱️ {internship.duration}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Stipend</span>
          <span className="meta-value">💰 ₹{internship.stipend?.toLocaleString()}/month</span>
        </div>
      </div>

      {/* 5. Job Description Text Block */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Job Description</h3>
        <p style={{ lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--text-main)' }}>
          {internship.description}
        </p>
      </div>

      {/* 6. Application Section - Controlled by User Session & Role */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
        {appliedSuccess ? (
          /* Render Success Alert upon submission */
          <div className="alert alert-success">
            <span>🎉 <strong>Application submitted successfully!</strong> You can monitor status in your student dashboard.</span>
          </div>
        ) : (
          <>
            {errorMsg && (
              <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
                <span>⚠️ {errorMsg}</span>
              </div>
            )}

            {/* Check User authentication status */}
            {!user ? (
              /* A. If user is guest, display Login CTA */
              <div style={{ textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', padding: '2rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                <p style={{ marginBottom: '1.2rem' }}>Are you interested in this position? Log in to apply.</p>
                <Link to="/login" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
                  Login to Apply
                </Link>
              </div>
            ) : user.role === 'student' ? (
              /* B. If user is Student, render Apply Form */
              <form onSubmit={handleApply} className="form-card" style={{ maxWidth: '100%', padding: '2rem', boxShadow: 'none' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>Apply for Internship</h3>
                <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>Please enter the link to your resume document (e.g. Google Drive, Dropbox, or PDF URL).</p>
                
                <div className="form-group">
                  <label htmlFor="resumeLink">Resume PDF Link</label>
                  <input
                    type="url"
                    id="resumeLink"
                    className="form-control"
                    placeholder="https://drive.google.com/file/d/.../view"
                    value={resumeLink}
                    onChange={(e) => setResumeLink(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success btn-block" disabled={applying}>
                  {applying ? 'Submitting CV...' : 'Submit Application'}
                </button>
              </form>
            ) : (
              /* C. If user is Recruiter or Admin, display Restriction Alert */
              <div className="alert alert-danger" style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
                <span>🛡️ Logged in as an <strong>{user.role}</strong> account. Applications are restricted to Student profiles.</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default InternshipDetails;
