// server/middleware/roleMiddleware.js

// Middleware factory that takes a list of allowed roles
// Usage: authorize('recruiter', 'admin') or authorize('admin')
const authorize = (...roles) => {
  return (req, res, next) => {
    // Ensure that req.user was attached by the 'protect' middleware
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized, no user profile found' });
    }

    // Check if the user's role is included in the allowed roles list
    // Example: if roles = ['recruiter'], and user.role = 'student', this returns false
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Forbidden: Role '${req.user.role}' is not authorized to access this resource`,
      });
    }

    // If the user's role is authorized, proceed to the next function
    next();
  };
};

module.exports = { authorize };
