// server/routes/applicationRoutes.js

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  applyInternship,
  getStudentApplications,
  getInternshipApplicants,
  updateApplicationStatus,
  getAllApplications,
  getAdminStats,
} = require('../controllers/applicationController');

// Import middleware for guarding routes
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Route for submitting an application
// POST /api/applications -> Protected, only Students can apply
router.post('/', protect, authorize('student'), applyInternship);

// Route for a student to view their own applied list
// GET /api/applications/student -> Protected, only Students
router.get('/student', protect, authorize('student'), getStudentApplications);

// Route for a recruiter to view all applicants for a specific internship post
// GET /api/applications/internship/:id -> Protected, only Recruiters
router.get('/internship/:id', protect, authorize('recruiter'), getInternshipApplicants);

// Route for a recruiter to update the status of a specific applicant
// PUT /api/applications/:id/status -> Protected, only Recruiters
router.put('/:id/status', protect, authorize('recruiter'), updateApplicationStatus);

// Route for an admin to view all applications across the platform
// GET /api/applications/admin/all -> Protected, only Admins
router.get('/admin/all', protect, authorize('admin'), getAllApplications);

// Route for an admin to get numerical stats for the dashboard charts/widgets
// GET /api/applications/admin/stats -> Protected, only Admins
router.get('/admin/stats', protect, authorize('admin'), getAdminStats);

module.exports = router;
