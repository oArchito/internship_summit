// server/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Import the User model to fetch user details

// Authentication middleware function
const protect = async (req, res, next) => {
  let token;

  // Check if the request contains the 'Authorization' header and if it starts with 'Bearer'
  // In HTTP standards, tokens are sent as: Authorization: Bearer <your_jwt_token>
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Split the header value by space. Example: "Bearer eyJhbGci..." -> ["Bearer", "eyJhbGci..."]
      // Index 1 contains the actual token string
      token = req.headers.authorization.split(' ')[1];

      // Verify the token using our secret key.
      // jwt.verify decodes the token. If it's expired or modified, it throws an error.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch the user from the database using the ID encoded in the token's payload
      // We use '.select('-password')' so that we don't load the hashed password into the request object for safety
      req.user = await User.findById(decoded.id).select('-password');

      // Check if the user still exists in the database
      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      // Call next() to proceed to the controller function (or next middleware)
      next();
    } catch (error) {
      console.error('Token verification error:', error.message);
      // If verification fails (expired or invalid token), return 401 Unauthorized
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // If there is no token in the headers at all, return 401 Unauthorized
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };
