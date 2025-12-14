/**
 * App Component - Root Component with Routing
 * 
 * This component sets up the routing for the entire application.
 * It uses React Router to navigate between different pages without reloading.
 * 
 * What we're learning:
 * 1. BrowserRouter - wraps the app to enable routing
 * 2. Routes and Route - define which component to show for each path
 * 3. Navigate - redirect users based on conditions
 * 4. Client-side routing - fast page transitions without server reload
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import User from './pages/User';

function App() {
  return (
    // Router component enables client-side routing throughout the app
    // This allows users to navigate without full page reloads
    <Router>
      {/* Routes container - holds all the route definitions */}
      <Routes>
        {/* 
          Route structure:
          path = the URL path
          element = the component to render when path matches
        */}
        
        {/* Register route - shows Register component at /register */}
        <Route path="/register" element={<Register />} />
        
        {/* Login route - shows Login component at /login */}
        <Route path="/login" element={<Login />} />
        
        {/* User dashboard route - shows User component at /user */}
        <Route path="/user" element={<User />} />
        
        {/* 
          Default route - redirects home (/) to /login
          This ensures users see login page when they first visit the app
        */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* 
          Catch-all route - redirects unknown paths to /login
          This handles any URLs that don't match the routes above
        */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
