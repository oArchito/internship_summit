// server/models/User.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Library used to hash passwords

// Define the User Schema structure
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'], // Required field with a custom error message
      trim: true, // Removes extra spaces from the beginning and end
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true, // No two users can have the same email address
      trim: true,
      lowercase: true, // Always save emails in lowercase for consistency
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    role: {
      type: String,
      enum: ['student', 'recruiter', 'admin'], // Restricts role to these three values only
      default: 'student', // Default role if not specified is 'student'
    },
  },
  {
    // Automatically adds 'createdAt' and 'updatedAt' timestamps to each document
    timestamps: true,
  }
);

// Mongoose Pre-Save Middleware (runs automatically before saving a user to the database)
// We use a regular function here (not an arrow function) so we can access the user document using 'this'
userSchema.pre('save', async function (next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) {
    return next(); // Skip hashing and go to the next step
  }

  try {
    // Generate a salt (random string) with 10 rounds of security
    const salt = await bcrypt.genSalt(10);
    // Hash the password using the salt and replace the plain-text password with the hash
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error); // Pass the error to Mongoose if hashing fails
  }
});

// Instance Method: Compare entered password with the hashed password in database
// This helper function can be called on any User document instance (e.g., user.matchPassword(password))
userSchema.methods.matchPassword = async function (enteredPassword) {
  // bcrypt.compare decrypts/compares the plain text password with the stored hash
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create the model from the schema and export it
// Mongoose will automatically create a collection named 'users' (plural of 'User')
const User = mongoose.model('User', userSchema);
module.exports = User;
