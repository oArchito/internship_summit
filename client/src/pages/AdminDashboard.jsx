// client/src/pages/AdminDashboard.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api'; // Axios instance

const AdminDashboard = () => {
  // State variables for analytics numbers
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Fetch system-wide counts from the server on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // GET /api/applications/admin/stats
        const response = await api.get('/applications/admin/stats');
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching admin statistics:', error);
        setErrorMsg('Failed to load system metrics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Calculating system metrics, please wait...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Admin Dashboard Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h2>System Analytics Dashboard</h2>
        <p>Monitor platform growth, review registered accounts, and manage postings.</p>
      </div>

      {errorMsg && <div className="alert alert-danger"><span>⚠️ {errorMsg}</span></div>}

      {/* 2. Grid of Numerical Stats Cards (Widgets) */}
      <div className="widgets-grid">
        {/* Total Users Widget */}
        <div className="widget-card">
          <div className="widget-title">Registered Accounts</div>
          <div className="widget-value">{stats?.totalUsers || 0}</div>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
            👥 Students: {stats?.studentsCount} | Recruiters: {stats?.recruitersCount}
          </p>
        </div>

        {/* Total Listings Widget */}
        <div className="widget-card success">
          <div className="widget-title">Active Internships</div>
          <div className="widget-value">{stats?.totalInternships || 0}</div>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--accent)' }}>
            💼 Live opportunities
          </p>
        </div>

        {/* Total Applications Widget */}
        <div className="widget-card">
          <div className="widget-title">Submitted Applications</div>
          <div className="widget-value">{stats?.totalApplications || 0}</div>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
            📝 Total submissions
          </p>
        </div>
      </div>

      {/* 3. Shortcuts / Quick Access Panel */}
      <div style={{ marginTop: '3rem', background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
        <h3 style={{ marginBottom: '1rem' }}>Administrative Quick Links</h3>
        <p style={{ marginBottom: '2rem' }}>Direct access panels for account auditing and content moderation.</p>
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/admin/users" className="btn btn-primary" style={{ padding: '0.8rem 1.5rem' }}>
            Manage Registered Users ({stats?.totalUsers})
          </Link>
          <Link to="/admin/internships" className="btn btn-outline" style={{ padding: '0.8rem 1.5rem' }}>
            Manage Live Listings ({stats?.totalInternships})
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
