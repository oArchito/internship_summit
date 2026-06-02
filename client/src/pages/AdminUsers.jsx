// client/src/pages/AdminUsers.jsx

import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api'; // Axios configured client
import { AuthContext } from '../context/AuthContext';

const AdminUsers = () => {
  const { user: currentUser } = useContext(AuthContext); // Access logged-in admin details

  // State variables
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // 1. Fetch all users from the backend
  const fetchUsers = async () => {
    try {
      // GET /api/auth/admin/users
      const response = await api.get('/auth/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setErrorMsg('Failed to load user directories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Delete a user account from MongoDB
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this user account? This cannot be undone.')) {
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');

    try {
      // DELETE /api/auth/admin/users/:id
      const response = await api.delete(`/auth/admin/users/${id}`);
      
      // Update the local state array of users so the deleted account disappears instantly
      setUsers(users.filter((u) => u._id !== id));
      setSuccessMsg(response.data.message || 'User account deleted successfully!');
    } catch (error) {
      console.error('Error deleting user:', error);
      const msg = error.response && error.response.data.message
        ? error.response.data.message
        : 'Failed to delete user';
      setErrorMsg(msg);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading user directories...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2>Manage User Directory</h2>
        <p>Audit and manage registered student and recruiter accounts below.</p>
      </div>

      {/* Alerts */}
      {errorMsg && <div className="alert alert-danger"><span>⚠️ {errorMsg}</span></div>}
      {successMsg && <div className="alert alert-success"><span>✅ {successMsg}</span></div>}

      {/* 3. User Table */}
      {users.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)' }}>
          <h3>No registered users found</h3>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email Address</th>
                <th>Joined Date</th>
                <th>System Role</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  {/* Name */}
                  <td style={{ fontWeight: '600' }}>{u.name}</td>
                  {/* Email */}
                  <td>{u.email}</td>
                  {/* Date format */}
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  {/* Role Tag badge */}
                  <td>
                    <span
                      className={`badge ${
                        u.role === 'admin'
                          ? 'badge-interview'
                          : u.role === 'recruiter'
                          ? 'badge-review'
                          : 'badge-applied'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  {/* Auditing Actions */}
                  <td style={{ textAlign: 'center' }}>
                    {u._id === currentUser._id ? (
                      // Disable delete button for the logged-in admin themselves
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                        Active Profile
                      </span>
                    ) : (
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        className="btn btn-danger"
                        style={{ padding: '0.3rem 0.8rem', fontSize: '0.85rem' }}
                      >
                        Delete User
                      </button>
                    )}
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

export default AdminUsers;
