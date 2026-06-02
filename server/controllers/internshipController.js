// server/controllers/internshipController.js

const Internship = require('../models/Internship'); // Import the Internship model

// @desc    Create a new internship posting
// @route   POST /api/internships
// @access  Private (Recruiter only)
const createInternship = async (req, res) => {
  const { title, company, description, stipend, duration, location } = req.body;

  // Validation: Check if all required fields are provided
  if (!title || !company || !description || !stipend || !duration || !location) {
    return res.status(400).json({ message: 'Please provide all details for the internship' });
  }

  try {
    // Create the internship and link it to the logged-in recruiter's ID
    // req.user._id is populated by our authMiddleware ('protect')
    const internship = await Internship.create({
      title,
      company,
      description,
      stipend,
      duration,
      location,
      recruiterId: req.user._id, // Associate the internship with the logged-in recruiter
    });

    return res.status(201).json(internship);
  } catch (error) {
    console.error('Error creating internship:', error.message);
    return res.status(500).json({ message: 'Server error, failed to create internship' });
  }
};

// @desc    Get all internships (with search/filter query)
// @route   GET /api/internships
// @access  Public
const getAllInternships = async (req, res) => {
  try {
    // Create a query object
    const queryObj = {};

    // Check if the client passed a 'search' query parameter
    // Example: /api/internships?search=React
    if (req.query.search) {
      // We search for matching keywords in the title, company, or location
      // '$regex' enables keyword matching, and '$options: "i"' makes it case-insensitive
      const searchKey = { $regex: req.query.search, $options: 'i' };
      
      queryObj.$or = [
        { title: searchKey },
        { company: searchKey },
        { location: searchKey }
      ];
    }

    // Query the database. Find all internships that match our query conditions
    // We sort them so the newest postings appear first (createdAt: -1)
    const internships = await Internship.find(queryObj)
      .sort({ createdAt: -1 })
      .populate('recruiterId', 'name email'); // Fetch the recruiter's name and email instead of just the ID

    return res.json(internships);
  } catch (error) {
    console.error('Error fetching internships:', error.message);
    return res.status(500).json({ message: 'Server error, failed to retrieve internships' });
  }
};

// @desc    Get details of a specific internship by ID
// @route   GET /api/internships/:id
// @access  Public
const getInternshipById = async (req, res) => {
  try {
    // Query the database for the internship using the ID parameter in the URL
    const internship = await Internship.findById(req.params.id).populate(
      'recruiterId',
      'name email'
    );

    // If the internship is not found, return 404 Not Found
    if (!internship) {
      return res.status(404).json({ message: 'Internship posting not found' });
    }

    return res.json(internship);
  } catch (error) {
    console.error('Error fetching internship details:', error.message);
    // If the ID is improperly formatted, Mongoose throws a CastError, which we handle here
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Internship posting not found (Invalid ID)' });
    }
    return res.status(500).json({ message: 'Server error, failed to retrieve details' });
  }
};

// @desc    Update an internship posting
// @route   PUT /api/internships/:id
// @access  Private (Recruiter who created it)
const updateInternship = async (req, res) => {
  const { title, company, description, stipend, duration, location } = req.body;

  try {
    // Find the internship in the database
    let internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: 'Internship posting not found' });
    }

    // Security Check: Verify that the user trying to update is the recruiter who posted it
    // We convert recruiterId to string because MongoDB ObjectIds are objects
    if (internship.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied: You can only edit your own internship postings',
      });
    }

    // Update the internship fields. If a field isn't in req.body, keep the old value.
    internship.title = title || internship.title;
    internship.company = company || internship.company;
    internship.description = description || internship.description;
    internship.stipend = stipend !== undefined ? stipend : internship.stipend;
    internship.duration = duration || internship.duration;
    internship.location = location || internship.location;

    // Save the updated internship document to MongoDB
    const updatedInternship = await internship.save();

    return res.json(updatedInternship);
  } catch (error) {
    console.error('Error updating internship:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Internship posting not found' });
    }
    return res.status(500).json({ message: 'Server error, failed to update' });
  }
};

// @desc    Delete an internship posting
// @route   DELETE /api/internships/:id
// @access  Private (Recruiter who created it OR Admin)
const deleteInternship = async (req, res) => {
  try {
    // Find the internship posting
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: 'Internship posting not found' });
    }

    // Security Check: Authorized if user is Admin OR user is the recruiter who created it
    const isOwner = internship.recruiterId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: 'Access denied: You do not have permission to delete this posting',
      });
    }

    // Delete the document from the database
    await Internship.findByIdAndDelete(req.params.id);

    return res.json({ message: 'Internship posting deleted successfully' });
  } catch (error) {
    console.error('Error deleting internship:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Internship posting not found' });
    }
    return res.status(500).json({ message: 'Server error, failed to delete' });
  }
};

module.exports = {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
};
