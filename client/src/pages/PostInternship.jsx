// client/src/pages/PostInternship.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api'; // Central Axios utility

const PostInternship = () => {
  // 1. Declare state variables for each form input
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');
  const [stipend, setStipend] = useState('');
  const [duration, setDuration] = useState('');
  const [location, setLocation] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [fetchingDetails, setFetchingDetails] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const navigate = useNavigate();
  const { id } = useParams(); // Retrieves the ':id' parameter from the URL if we are in Edit mode

  const isEditMode = !!id; // Converts the ID string to a boolean. True means edit mode, false means create mode.

  // 2. If in Edit Mode, fetch current internship details to pre-populate the form inputs
  useEffect(() => {
    if (isEditMode) {
      const fetchInternshipDetails = async () => {
        setFetchingDetails(true);
        try {
          const response = await api.get(`/internships/${id}`);
          const { title, company, description, stipend, duration, location } = response.data;
          
          setTitle(title);
          setCompany(company);
          setDescription(description);
          setStipend(stipend);
          setDuration(duration);
          setLocation(location);
        } catch (error) {
          console.error('Error fetching details:', error);
          setErrorMsg('Failed to retrieve internship details for editing');
        } finally {
          setFetchingDetails(false);
        }
      };

      fetchInternshipDetails();
    }
  }, [id, isEditMode]);

  // 3. Form Submit Handler (handles both Post and Update)
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop page reload
    setErrorMsg('');

    // Field Validation Checks
    if (!title || !company || !description || !stipend || !duration || !location) {
      return setErrorMsg('Please fill in all form fields');
    }

    setLoading(true);

    // Build the request payload object
    const postData = {
      title,
      company,
      description,
      stipend: Number(stipend), // Ensure stipend is stored as a number
      duration,
      location,
    };

    try {
      if (isEditMode) {
        // Send PUT request to edit existing posting
        await api.put(`/internships/${id}`, postData);
      } else {
        // Send POST request to create new posting
        await api.post('/internships', postData);
      }

      // Redirect recruiter back to their dashboard upon success
      navigate('/recruiter');
    } catch (error) {
      console.error('Error saving internship:', error);
      const msg = error.response && error.response.data.message
        ? error.response.data.message
        : 'Failed to save internship posting';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  if (fetchingDetails) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading posting details...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      {/* Dynamic Header */}
      <h2 style={{ marginBottom: '1.5rem' }}>
        {isEditMode ? 'Edit Internship Posting' : 'Post a New Internship'}
      </h2>

      {/* Render error notification if present */}
      {errorMsg && (
        <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
          <span>⚠️ {errorMsg}</span>
        </div>
      )}

      {/* 4. Submission Form */}
      <form onSubmit={handleSubmit} className="form-card" style={{ maxWidth: '100%', padding: '2rem' }}>
        {/* Title */}
        <div className="form-group">
          <label htmlFor="title">Internship Title / Role</label>
          <input
            type="text"
            id="title"
            placeholder="e.g. React Frontend Intern"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Company */}
        <div className="form-group">
          <label htmlFor="company">Company Name</label>
          <input
            type="text"
            id="company"
            placeholder="e.g. Google India"
            className="form-control"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>

        {/* Location */}
        <div className="form-group">
          <label htmlFor="location">Location / Office Mode</label>
          <input
            type="text"
            id="location"
            placeholder="e.g. Remote, Bangalore, Delhi NCR"
            className="form-control"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        {/* Duration & Stipend Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="duration">Duration</label>
            <input
              type="text"
              id="duration"
              placeholder="e.g. 3 Months"
              className="form-control"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="stipend">Stipend (INR/Month)</label>
            <input
              type="number"
              id="stipend"
              placeholder="e.g. 15000"
              className="form-control"
              value={stipend}
              onChange={(e) => setStipend(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description">Detailed Job Description</label>
          <textarea
            id="description"
            rows="5"
            placeholder="Explain duties, skill requirements, perks..."
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ resize: 'vertical' }}
            required
          ></textarea>
        </div>

        {/* Submit Actions */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            type="button"
            onClick={() => navigate('/recruiter')}
            className="btn btn-outline"
            style={{ flex: 1 }}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="btn btn-success"
            style={{ flex: 2 }}
            disabled={loading}
          >
            {loading ? 'Saving...' : isEditMode ? 'Update Posting' : 'Publish Internship'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostInternship;
