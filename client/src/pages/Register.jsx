// client/src/pages/Register.jsx

import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  // 1. Declare state variables to hold registration form inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student'); // Default role is student
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoadingState] = useState(false);

  // 2. Fetch auth values and navigation hooks
  const { register, user } = useContext(AuthContext);
  const navigate = useNavigate();

  // 3. If user is already logged in, redirect them to their respective dashboard
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'recruiter') navigate('/recruiter');
      else navigate('/student');
    }
  }, [user, navigate]);

  // 4. Form Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop page reload
    setErrorMsg(''); // Reset error message

    // Input Validation checks
    if (!name || !email || !password || !role) {
      return setErrorMsg('Please fill in all fields');
    }

    if (password.length < 6) {
      return setErrorMsg('Password must be at least 6 characters long');
    }

    setLoadingState(true); // Disable submit button

    // Call the register function from our AuthContext
    const result = await register(name, email, password, role);

    setLoadingState(false);

    if (result.success) {
      // Success: User is logged in. The useEffect above will handle redirection automatically.
      console.log('Registration successful!');
    } else {
      // Failure: Display the error message
      setErrorMsg(result.error);
    }
  };

  return (
    <div className="auth-container">
      <div className="form-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Create an Account</h2>

        {/* 5. Error message warning block */}
        {errorMsg && (
          <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
            <span>⚠️ {errorMsg}</span>
          </div>
        )}

        {/* 6. Registration Form */}
        <form onSubmit={handleSubmit}>
          {/* Full Name field */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Aman Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="aman@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password field */}
          <div className="form-group">
            <label htmlFor="password">Password (min 6 chars)</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Role selector dropdown field */}
          <div className="form-group">
            <label htmlFor="role">Register As</label>
            <select
              id="role"
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="student">Student (Apply for internships)</option>
              <option value="recruiter">Recruiter (Post & manage internships)</option>
            </select>
          </div>

          {/* Register Submit button */}
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        {/* Redirect link back to Login */}
        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
