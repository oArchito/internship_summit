// client/src/pages/InternshipList.jsx

import React, { useState, useEffect } from 'react';
import api from '../services/api'; // Axios config
import InternshipCard from '../components/InternshipCard'; // Reusable card component

const InternshipList = () => {
  // State variables
  const [internships, setInternships] = useState([]);
  const [searchQuery, setSearchQuery] = useState(''); // Stores input text typed in search box
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Fetch postings from MongoDB (runs on page load, and when search queries are submitted)
  const fetchInternships = async (keyword = '') => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Build the URL. If a keyword is provided, append '?search=keyword'
      const url = keyword ? `/internships?search=${encodeURIComponent(keyword)}` : '/internships';
      const response = await api.get(url);
      setUsersListOrPostings(response.data);
    } catch (error) {
      console.error('Error fetching internships:', error);
      setErrorMsg('Failed to load internships. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Helper setter to handle state assignment cleanly
  const setUsersListOrPostings = (data) => {
    setInternships(data);
  };

  // Run once on component mount
  useEffect(() => {
    fetchInternships();
  }, []);

  // 2. Search Submission Handler
  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Stop page refresh
    fetchInternships(searchQuery); // Trigger API fetch with the search string
  };

  // 3. Render loading spinner
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Searching for opportunities...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header Banner */}
      <div style={{ marginBottom: '2rem' }}>
        <h2>Available Internship Positions</h2>
        <p>Discover live opportunities, search by role or company, and apply instantly.</p>
      </div>

      {/* 4. Search Form Panel */}
      <form onSubmit={handleSearchSubmit} className="search-container">
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search by Job Title, Company, or Location (e.g. React, Bangalore, Remote)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} // Update state on typing
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
          Search
        </button>
        {searchQuery && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSearchQuery('');
              fetchInternships(''); // Reset listings
            }}
          >
            Clear
          </button>
        )}
      </form>

      {/* Error notification */}
      {errorMsg && <div className="alert alert-danger"><span>⚠️ {errorMsg}</span></div>}

      {/* 5. Render Grid of Listings */}
      {internships.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <h3>No matching internships found</h3>
          <p>Try using different keywords or clearing your search filters.</p>
        </div>
      ) : (
        <div className="grid-layout">
          {/* Map through list items and render InternshipCard for each */}
          {internships.map((internship) => (
            <InternshipCard key={internship._id} internship={internship} />
          ))}
        </div>
      )}
    </div>
  );
};

export default InternshipList;
