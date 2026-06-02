// client/src/context/AuthContext.jsx

import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api'; // Import our configured axios instance

// 1. Create the Auth Context. Other components will use this to access state.
export const AuthContext = createContext();

// 2. Create the Provider Component
// This component wraps our entire application, giving all children access to the auth values
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Holds the logged-in user profile
  const [loading, setLoading] = useState(true); // Prevents page flash during load checks

  // 3. Load user from localStorage on initial website load (persistence)
  useEffect(() => {
    const checkLoggedIn = () => {
      const storedUserInfo = localStorage.getItem('userInfo');
      if (storedUserInfo) {
        // Parse the stored string back into a JS object and set state
        setUser(JSON.parse(storedUserInfo));
      }
      setLoading(false); // Stop loading spinner once check is finished
    };

    checkLoggedIn();
  }, []);

  // 4. Function: Login User
  const login = async (email, password) => {
    try {
      // Call the login API endpoint
      const response = await api.post('/auth/login', { email, password });
      
      // Save the response data (includes user details and token) to localStorage
      // We must stringify it because localStorage can only store text strings
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      // Set the user state to log the user in globally
      setUser(response.data);
      return { success: true };
    } catch (error) {
      // If error occurs, extract the error message from the response
      const errorMessage =
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Login failed, check credentials';
      return { success: false, error: errorMessage };
    }
  };

  // 5. Function: Register User
  const register = async (name, email, password, role) => {
    try {
      // Call the register API endpoint
      const response = await api.post('/auth/register', { name, email, password, role });
      
      // Save details to localStorage
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      // Log user in by setting the state
      setUser(response.data);
      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Registration failed';
      return { success: false, error: errorMessage };
    }
  };

  // 6. Function: Logout User
  const logout = () => {
    // Clear the stored user session from localStorage
    localStorage.removeItem('userInfo');
    // Set user state to null to trigger redirects on the frontend
    setUser(null);
  };

  // 7. Render Provider with state variables and functions
  // We pass 'user', 'loading', 'login', 'register', and 'logout' so any page can import and use them
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
