// client/src/pages/Home.jsx

import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext); // Check if a user is logged in to toggle button destinations

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
      {/* 1. Hero Title & Subtitle */}
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
        Find Your Dream <span style={{ color: 'var(--primary)', background: 'linear-gradient(to right, #6366f1, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Internship</span> Today
      </h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
        Connect with top companies, apply to curated listings, and track your application status in real-time. Designed for students, recruiters, and administrators.
      </p>

      {/* 2. Interactive Navigation Actions based on Logged-in state */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <Link to="/internships" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          Explore Internships
        </Link>

        {user ? (
          // If logged in, direct them to dashboard
          <Link
            to={user.role === 'admin' ? '/admin' : user.role === 'recruiter' ? '/recruiter' : '/student'}
            className="btn btn-success"
            style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
          >
            Go to My Dashboard
          </Link>
        ) : (
          // If guest, direct them to sign up
          <Link to="/register" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Register as Student/Recruiter
          </Link>
        )}
      </div>

      {/* 3. Platform Key Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '5rem' }}>
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎓</div>
          <h3>For Students</h3>
          <p>Browse active postings, apply with resume links, and view interview status updates instantly.</p>
        </div>

        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💼</div>
          <h3>For Recruiters</h3>
          <p>Create job descriptions, review student resumes, short-list candidates, and schedule interviews.</p>
        </div>

        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🛠️</div>
          <h3>For Admins</h3>
          <p>Manage users, flag inappropriate listings, monitor applications, and view database analytics.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
