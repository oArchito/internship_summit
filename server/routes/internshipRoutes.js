// server/routes/internshipRoutes.js

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
} = require('../controllers/internshipController');

// Import middleware for guarding routes
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Route for creating a posting and fetching all postings
// POST /api/internships -> Protected, only Recruiters can create
// GET /api/internships  -> Public, anyone can view & search internships
router
  .route('/')
  .post(protect, authorize('recruiter'), createInternship)
  .get(getAllInternships);

// Routes targeting a specific internship by ID
// GET /api/internships/:id    -> Public, anyone can view specific internship details
// PUT /api/internships/:id    -> Protected, only Recruiters can update
// DELETE /api/internships/:id -> Protected, Recruiters or Admins can delete
router
  .route('/:id')
  .get(getInternshipById)
  .put(protect, authorize('recruiter'), updateInternship)
  .delete(protect, authorize('recruiter', 'admin'), deleteInternship);

module.exports = router;
