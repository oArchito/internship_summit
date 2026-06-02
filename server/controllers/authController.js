// server/controllers/authController.js

const User = require('../models/User'); // Import the User model to talk to the database
const jwt = require('jsonwebtoken'); // Import jsonwebtoken to generate user session tokens

// Helper function to generate a JSON Web Token
// We encode the user's ID as the payload and sign it with our secret key
// We set it to expire in 30 days
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  // Simple Validation: Ensure all fields are filled
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please enter all required fields' });
  }

  try {
    // Check if the user already exists in the database
    const userExists = await User.findOne({ email });

    if (userExists) {
      // 400 Bad Request
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Create and save the new user in MongoDB
    // Note: The pre-save hook in models/User.js will automatically hash the password before saving
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student', // If no role is provided, default to 'student'
    });

    if (user) {
      // If user creation was successful, respond with status 201 Created
      // Send back the user details and the newly generated JWT token
      return res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id), // This token will be saved on the frontend
      });
    } else {
      return res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Registration error:', error.message);
    return res.status(500).json({ message: 'Server error, registration failed' });
  }
};

// @desc    Authenticate user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Simple Validation: Ensure email and password are provided
  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide both email and password' });
  }

  try {
    // Find the user by their email in the database
    const user = await User.findOne({ email });

    // If user is found and the password matches (using the helper method in User model)
    if (user && (await user.matchPassword(password))) {
      // Respond with status 200 OK and return user profile details along with the JWT token
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      // If user is not found or password does not match, return 401 Unauthorized
      // TIP: Use a generic error message for security so hackers don't know which field was wrong
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({ message: 'Server error, login failed' });
  }
};

// @desc    Get user profile details
// @route   GET /api/auth/profile
// @access  Private (Requires JWT token)
const getUserProfile = async (req, res) => {
  // The 'protect' middleware has already fetched the user from the database
  // and attached it to 'req.user'. We can simply return it.
  if (req.user) {
    return res.json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    });
  } else {
    return res.status(404).json({ message: 'User profile not found' });
  }
};

// @desc    Get all users (Admin only)
// @route   GET /api/auth/admin/users
// @access  Private (Admin only)
const getAllUsers = async (req, res) => {
  try {
    // Find all users in the database, excluding their passwords for safety
    // Sort them alphabetically by name
    const users = await User.find().select('-password').sort({ name: 1 });
    return res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error.message);
    return res.status(500).json({ message: 'Server error, failed to retrieve users' });
  }
};

// @desc    Delete a user (Admin only)
// @route   DELETE /api/auth/admin/users/:id
// @access  Private (Admin only)
const deleteUser = async (req, res) => {
  try {
    // Find the user to delete
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Prevent administrators from deleting themselves by accident
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Admins cannot delete their own profile' });
    }

    // Delete the user from the database
    await User.findByIdAndDelete(req.params.id);

    return res.json({ message: 'User account deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(500).json({ message: 'Server error, user deletion failed' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  deleteUser,
};
