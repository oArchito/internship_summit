// client/src/services/api.js

import axios from 'axios';

// Create a configured instance of Axios
// This saves us from typing "http://localhost:5050/api" for every request
const api = axios.create({
  baseURL: 'http://localhost:5050/api',
});

// Axios Request Interceptor
// This code runs automatically before Axios sends ANY request to the backend server.
// We intercept the request to inject our authentication token.
api.interceptors.request.use(
  (config) => {
    // 1. Retrieve the user profile from local storage
    const userInfo = localStorage.getItem('userInfo');

    if (userInfo) {
      // 2. Parse the JSON string back into a JavaScript object
      const user = JSON.parse(userInfo);
      
      // 3. If a token exists in the user object, attach it to the request header
      if (user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }

    return config; // Continue with the request
  },
  (error) => {
    // Handle request configuration errors
    return Promise.reject(error);
  }
);

export default api;
