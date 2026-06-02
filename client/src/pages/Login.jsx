// client/src/pages/Login.jsx

import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  // 1. Declare state variables to store input values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState(''); // Stores validation/server error messages
  const [loading, setLoadingState] = useState(false); // Manages button loading state during API calls

  // 2. Fetch auth values and hooks
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  // 3. React Security: If the user is already logged in, redirect them away from the login page immediately
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'recruiter') navigate('/recruiter');
      else navigate('/student');
    }
  }, [user, navigate]);

  // 4. Form Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the browser from reloading the page
    setErrorMsg(''); // Reset error message

    // Client-side validations
    if (!email || !password) {
      return setErrorMsg('Please fill in all fields');
    }

    setLoadingState(true); // Disable button to prevent double-clicks

    // Call the login function from our AuthContext
    const result = await login(email, password);

    setLoadingState(false);

    if (result.success) {
      // If login is successful, the useEffect hook above will trigger and redirect the user automatically
      console.log('Login successful!');
    } else {
      // If login fails, display the error returned by the server
      setErrorMsg(result.error);
    }
  };

  return (
    <div className="auth-container">
      <div className="form-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login to Account</h2>

        {/* 5. Render error message if it exists */}
        {errorMsg && (
          <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
            <span>⚠️ {errorMsg}</span>
          </div>
        )}

        {/* 6. Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email input field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Update state on typing
              required
            />
          </div>

          {/* Password input field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // Update state on typing
              required
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Link to Registration page */}
        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
