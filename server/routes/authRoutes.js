// server/routes/authRoutes.js

const express = require('express');
const router = express.Router(); // Create an Express router instance

// Import controller functions
const {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  deleteUser,
} = require('../controllers/authController');

// Import authentication and role middleware
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Route for registration
// Maps POST requests to /api/auth/register
router.post('/register', registerUser);

// Route for login
// Maps POST requests to /api/auth/login
router.post('/login', loginUser);

// Route for getting logged-in user's profile details
// Maps GET requests to /api/auth/profile
// Note: We pass 'protect' middleware first. If token check fails, getUserProfile will never run.
router.get('/profile', protect, getUserProfile);

// Admin-only user management routes
// GET /api/auth/admin/users     -> Returns a list of all users
// DELETE /api/auth/admin/users/:id -> Deletes a specific user by ID
router.get('/admin/users', protect, authorize('admin'), getAllUsers);
router.delete('/admin/users/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
