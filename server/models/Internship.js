// server/models/Internship.js

const mongoose = require('mongoose');

// Define the Internship Schema structure
const internshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add an internship title'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Please add a company name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    stipend: {
      type: Number,
      required: [true, 'Please add a stipend amount'],
    },
    duration: {
      type: String,
      required: [true, 'Please add duration (e.g., 3 months)'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Please add a location (e.g., Remote, Bangalore)'],
      trim: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId, // Connects to the User ID in users collection
      ref: 'User', // Establishes the relationship: this ID refers to a document in the 'User' model
      required: true,
    },
  },
  {
    // Automatically adds 'createdAt' and 'updatedAt' timestamps
    timestamps: true,
  }
);

// Create the model from the schema and export it
const Internship = mongoose.model('Internship', internshipSchema);
module.exports = Internship;
