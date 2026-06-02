// server/controllers/applicationController.js

const Application = require('../models/Application'); // Import Application model
const Internship = require('../models/Internship'); // Import Internship model to verify posts
const User = require('../models/User'); // Import User model for admin stats

// @desc    Apply for an internship
// @route   POST /api/applications
// @access  Private (Student only)
const applyInternship = async (req, res) => {
  const { internshipId, resumeLink } = req.body;

  // Validation: Check if required inputs are present
  if (!internshipId || !resumeLink) {
    return res.status(400).json({ message: 'Please provide internship ID and a resume link' });
  }

  try {
    // 1. Verify that the internship posting actually exists
    const internship = await Internship.findById(internshipId);
    if (!internship) {
      return res.status(404).json({ message: 'Internship posting not found' });
    }

    // 2. Check if the student has already applied to this internship
    // We query by studentId and internshipId
    const alreadyApplied = await Application.findOne({
      studentId: req.user._id,
      internshipId: internshipId,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied to this internship' });
    }

    // 3. Create the application
    const application = await Application.create({
      studentId: req.user._id, // Logged in student
      internshipId,
      resumeLink,
      status: 'Applied', // Starting status
    });

    return res.status(201).json(application);
  } catch (error) {
    console.error('Error applying for internship:', error.message);
    return res.status(500).json({ message: 'Server error, application failed' });
  }
};

// @desc    Get applications submitted by the logged-in student
// @route   GET /api/applications/student
// @access  Private (Student only)
const getStudentApplications = async (req, res) => {
  try {
    // Find all applications where studentId matches the logged-in user
    // We populate the internship details so the student can see the title, company, etc.
    const applications = await Application.find({ studentId: req.user._id })
      .sort({ createdAt: -1 })
      .populate('internshipId');

    return res.json(applications);
  } catch (error) {
    console.error('Error fetching student applications:', error.message);
    return res.status(500).json({ message: 'Server error, retrieval failed' });
  }
};

// @desc    Get all applicants for a specific internship posting
// @route   GET /api/applications/internship/:id
// @access  Private (Recruiter who posted it only)
const getInternshipApplicants = async (req, res) => {
  try {
    // 1. Find the internship first
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: 'Internship posting not found' });
    }

    // 2. Verify that the recruiter requesting the applicants list is the one who created it
    if (internship.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied: You can only view applications for your own postings',
      });
    }

    // 3. Query all applications for this internship
    // We populate the student's profile details (name, email)
    const applications = await Application.find({ internshipId: req.params.id })
      .sort({ createdAt: -1 })
      .populate('studentId', 'name email');

    return res.json(applications);
  } catch (error) {
    console.error('Error fetching applicants:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Internship posting not found' });
    }
    return res.status(500).json({ message: 'Server error, retrieval failed' });
  }
};

// @desc    Update application status (e.g., Shortlist, Select, Reject)
// @route   PUT /api/applications/:id/status
// @access  Private (Recruiter who created the internship only)
const updateApplicationStatus = async (req, res) => {
  const { status } = req.body;

  // Validation: Check if a status was sent
  if (!status) {
    return res.status(400).json({ message: 'Please provide a status' });
  }

  // Check if status is a valid option
  const allowedStatuses = ['Applied', 'Under Review', 'Interview Scheduled', 'Selected', 'Rejected'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid application status value' });
  }

  try {
    // 1. Find the application and populate the internship details
    // We need the internship details to verify if the recruiter owns the posting
    const application = await Application.findById(req.params.id).populate('internshipId');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // 2. Security Check: Verify that the logged-in recruiter is the owner of the internship
    const recruiterId = application.internshipId.recruiterId;
    if (recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied: You can only change status for your own internship applicants',
      });
    }

    // 3. Update status and save
    application.status = status;
    const updatedApplication = await application.save();

    return res.json(updatedApplication);
  } catch (error) {
    console.error('Error updating application status:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Application not found' });
    }
    return res.status(500).json({ message: 'Server error, status update failed' });
  }
};

// @desc    Get all applications in the system
// @route   GET /api/applications/admin/all
// @access  Private (Admin only)
const getAllApplications = async (req, res) => {
  try {
    // Find all applications, populate student profile and internship profile details
    const applications = await Application.find()
      .sort({ createdAt: -1 })
      .populate('studentId', 'name email')
      .populate('internshipId', 'title company');

    return res.json(applications);
  } catch (error) {
    console.error('Error fetching all applications:', error.message);
    return res.status(500).json({ message: 'Server error, retrieval failed' });
  }
};

// @desc    Get dashboard analytics numbers (Admin Dashboard)
// @route   GET /api/applications/admin/stats
// @access  Private (Admin only)
const getAdminStats = async (req, res) => {
  try {
    // Run database counts in parallel using Promise.all for high performance
    const [totalUsers, totalInternships, totalApplications, studentsCount, recruitersCount] = await Promise.all([
      User.countDocuments(),
      Internship.countDocuments(),
      Application.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'recruiter' }),
    ]);

    return res.json({
      totalUsers,
      totalInternships,
      totalApplications,
      studentsCount,
      recruitersCount,
    });
  } catch (error) {
    console.error('Error fetching admin statistics:', error.message);
    return res.status(500).json({ message: 'Server error, failed to load analytics' });
  }
};

module.exports = {
  applyInternship,
  getStudentApplications,
  getInternshipApplicants,
  updateApplicationStatus,
  getAllApplications,
  getAdminStats,
};
