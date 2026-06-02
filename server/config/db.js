// server/config/db.js

// Import mongoose, which is the library we use to talk to MongoDB
const mongoose = require('mongoose');

// Define an asynchronous function to connect to the database
// We use async/await because connecting to a database is a network operation that takes time
const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the URI stored in our environment variables (.env)
    // mongoose.connect returns a promise. We wait until it succeeds.
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    // If connection is successful, print the host name to the console
    console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, print the error and exit the server process with failure code (1)
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

// Export the function so it can be imported and executed in server.js
module.exports = connectDB;
