// server/seed.js

// Load environment variables (.env contains MONGO_URI)
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Import our models
const User = require('./models/User');
const Internship = require('./models/Internship');
const Application = require('./models/Application');
const connectDB = require('./config/db');

// Main Seed Function
const seedDatabase = async () => {
  try {
    // 1. Establish database connection
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to database!');

    // 2. Clean out any existing data to start fresh
    console.log('Cleaning collections...');
    await User.deleteMany({});
    await Internship.deleteMany({});
    await Application.deleteMany({});
    console.log('Collections cleared!');

    // 3. Create Seed Users
    console.log('Creating default users...');
    
    // Note: We create users via User.create() so that the 'pre-save' hook 
    // in models/User.js triggers automatically, hashing the passwords.
    
    const student = await User.create({
      name: 'Rohan Verma',
      email: 'student@example.com',
      password: 'password123',
      role: 'student',
    });

    const recruiter = await User.create({
      name: 'Aditya Sen',
      email: 'recruiter@example.com',
      password: 'password123',
      role: 'recruiter',
    });

    const admin = await User.create({
      name: 'Super Admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    });

    console.log('Default users created:');
    console.log(`- Student: ${student.email} (Password: password123)`);
    console.log(`- Recruiter: ${recruiter.email} (Password: password123)`);
    console.log(`- Admin: ${admin.email} (Password: password123)`);

    // 4. Create Mock Internships associated with our Recruiter ID
    console.log('\nCreating mock internships...');
    
    const internship1 = await Internship.create({
      title: 'React Frontend Developer Intern',
      company: 'TCS Digital',
      description: 'We are looking for a React.js developer with knowledge of Redux, CSS Flexbox, and API integration. You will collaborate with backend developers to build dashboards and client panels. Must have good understanding of JavaScript array methods and hooks.',
      stipend: 15000,
      duration: '3 Months',
      location: 'Remote',
      recruiterId: recruiter._id, // Relate this posting to the recruiter
    });

    const internship2 = await Internship.create({
      title: 'Express Node.js backend Intern',
      company: 'Infosys',
      description: 'Join our team as a Node.js backend developer. You will build REST API endpoints, configure MongoDB aggregation pipelines, design schemas, and handle JWT authentication security. Strong proficiency in JavaScript Promises and Express middleware is required.',
      stipend: 18000,
      duration: '6 Months',
      location: 'Bangalore (On-site)',
      recruiterId: recruiter._id,
    });

    const internship3 = await Internship.create({
      title: 'Full Stack Web Developer (MERN)',
      company: 'Wipro Technologies',
      description: 'Exciting opportunity to build end-to-end web apps. Requires React.js, Express, Node.js, and MongoDB. Will be responsible for building dashboards, responsive CSS layouts, and setting up secure auth policies.',
      stipend: 25000,
      duration: '6 Months',
      location: 'Hyderabad (Hybrid)',
      recruiterId: recruiter._id,
    });

    console.log(`Mock internships created: ${internship1.title}, ${internship2.title}, ${internship3.title}`);

    // 5. Create a Mock Application submitted by our Student ID to TCS React Internship
    console.log('\nSubmitting initial mock application...');
    
    const application = await Application.create({
      studentId: student._id, // Relate to our student Rohan
      internshipId: internship1._id, // Relate to React Frontend Internship
      resumeLink: 'https://drive.google.com/file/d/demo_resume_link/view',
      status: 'Applied', // Starting status
    });

    console.log(`Mock application registered: student ${student.name} applied to ${internship1.title}`);
    console.log('\nSeeding completed successfully!');
    process.exit(0); // Exit process with success code
  } catch (error) {
    console.error('Seeding failed with error:', error.message);
    process.exit(1); // Exit process with failure code
  }
};

// Execute the seeder function
seedDatabase();
