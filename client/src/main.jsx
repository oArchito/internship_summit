// client/src/main.jsx

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css'; // Global custom styling
import { AuthProvider } from './context/AuthContext'; // Global authentication state provider

// Get the HTML root div
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

// Render the application wrapped inside our Routing and Authentication providers
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
