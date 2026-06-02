// server/models/Application.js

const mongoose = require('mongoose');

// Define the Application Schema structure
const applicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId, // Connects to the User ID of the student
      ref: 'User', // Refers to the 'User' model
      required: true,
    },
    internshipId: {
      type: mongoose.Schema.Types.ObjectId, // Connects to the Internship ID
      ref: 'Internship', // Refers to the 'Internship' model
      required: true,
    },
    resumeLink: {
      type: String,
      required: [true, 'Please provide a link to your resume (e.g., Google Drive or PDF link)'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['Applied', 'Under Review', 'Interview Scheduled', 'Selected', 'Rejected'],
      default: 'Applied', // When first submitted, the application is in 'Applied' state
    },
  },
  {
    // Automatically adds 'createdAt' and 'updatedAt' timestamps
    timestamps: true,
  }
);

// Prevent students from applying to the same internship multiple times
// We create a compound index of studentId and internshipId and make it unique
applicationSchema.index({ studentId: 1, internshipId: 1 }, { unique: true });

// Create the model from the schema and export it
const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;
