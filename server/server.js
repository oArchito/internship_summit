// server/server.js

// 1. Load environment variables from the .env file
// This must happen at the very top, before we use any variables (like PORT or MONGO_URI)
require('dotenv').config();

const express = require('express');
const cors = require('cors'); // Middleware to allow frontend-backend requests from different ports
const connectDB = require('./config/db'); // Database connection helper

// Import Routers
const authRoutes = require('./routes/authRoutes');
const internshipRoutes = require('./routes/internshipRoutes');
const applicationRoutes = require('./routes/applicationRoutes');

// 2. Connect to MongoDB database
connectDB();

// 3. Initialize the Express Application
const app = express();

// 4. Set Up Global Middleware
// CORS (Cross-Origin Resource Sharing) is required because React runs on port 5173 (Vite)
// and Express runs on port 5000. By default, browsers block requests across different ports.
app.use(cors());

// Express built-in parser middleware. It reads raw JSON text from incoming POST/PUT request bodies
// and converts it into a JavaScript object accessible under 'req.body'.
app.use(express.json());

// 5. Mount API Routes
// All requests starting with /api/auth will be redirected to authRoutes
app.use('/api/auth', authRoutes);
// All requests starting with /api/internships will be redirected to internshipRoutes
app.use('/api/internships', internshipRoutes);
// All requests starting with /api/applications will be redirected to applicationRoutes
app.use('/api/applications', applicationRoutes);

// Simple Welcome Route to check if server is running
app.get('/', (req, res) => {
  res.send('Internship Management API is running...');
});

// 6. Global 404 Route handler (for URLs that do not match any defined endpoints)
app.use((req, res, next) => {
  res.status(404).json({ message: `API route not found - ${req.originalUrl}` });
});

// 7. Global Error Handler Middleware
// In Express, any middleware with exactly FOUR arguments (err, req, res, next) is treated
// as an error-handling middleware. Express routes will redirect unhandled errors here.
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  
  // Set response status code (default to 500 Server Error if status is not set)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    // In development mode, send the full error stack trace to help debugging
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// 8. Define Server Port and Start Listening
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running in development mode on port ${PORT}`);
});
