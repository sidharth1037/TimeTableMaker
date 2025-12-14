import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * User Component (Dashboard/Profile Page)
 * 
 * This page displays user information after they've logged in.
 * It's only accessible to authenticated users.
 * 
 * What we're learning:
 * 1. useEffect hook - running code when component loads
 * 2. Protected routes - checking for authentication
 * 3. Making authenticated API requests - sending token in headers
 * 4. Local storage - persisting data across page refreshes
 * 5. Logout functionality
 */
function User() {
  // State to store user data fetched from backend
  const [user, setUser] = useState(null);
  
  // State for loading indicator while fetching data
  const [loading, setLoading] = useState(true);
  
  // State for error messages
  const [error, setError] = useState('');
  
  // Hook for navigation (used for logout)
  const navigate = useNavigate();

  /**
   * useEffect hook runs when component first mounts (loads)
   * The empty dependency array [] means it only runs once
   * 
   * This effect:
   * 1. Checks if user is authenticated (has token)
   * 2. Fetches user data from backend if authenticated
   * 3. Handles errors if user is not authenticated
   */
  useEffect(() => {
    // Function to fetch user data
    const fetchUserData = async () => {
      try {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        
        // If no token, user is not logged in - redirect to login
        if (!token) {
          navigate('/login');
          return;
        }

        // Make request to backend's protected /user endpoint
        // Include token in Authorization header
        const response = await fetch('http://localhost:5000/api/auth/user', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // Send token in Authorization header
            // This proves to the backend that we're authenticated
            'Authorization': `Bearer ${token}`,
          },
        });

        // Handle authentication errors (expired token, invalid token, etc.)
        if (!response.ok) {
          // If token is invalid/expired, clear it and redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          throw new Error('Session expired. Please login again.');
        }

        // Parse user data from response
        const userData = await response.json();
        
        // Store user data in state for display
        setUser(userData);
      } catch (err) {
        // Show error message
        setError(err.message);
        console.error('Error fetching user data:', err);
      } finally {
        // Always hide loading indicator when done
        setLoading(false);
      }
    };

    // Call the fetch function
    fetchUserData();
  }, []); // Empty dependency array means this runs only once on component mount

  /**
   * handleLogout - Log out the user and redirect to login
   * This removes authentication data and redirects home
   */
  const handleLogout = () => {
    // Remove token from storage
    localStorage.removeItem('token');
    
    // Remove user info from storage
    localStorage.removeItem('user');
    
    // Redirect to login page
    navigate('/login');
  };

  // Show loading state while fetching user data
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  // Show error if something went wrong
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Show user profile/dashboard when user data is loaded
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
      {/* Header with logout button */}
      <header className="bg-white shadow-lg rounded-lg p-4 mb-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main content - User Profile Card */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          {/* Welcome message */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome, {user?.username}!
            </h2>
            <p className="text-gray-600">Here's your profile information</p>
          </div>

          {/* User Information Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* User ID Card */}
            <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
              <p className="text-gray-600 font-semibold mb-2">User ID</p>
              <p className="text-2xl font-bold text-blue-600">{user?._id}</p>
            </div>

            {/* Username Card */}
            <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
              <p className="text-gray-600 font-semibold mb-2">Username</p>
              <p className="text-2xl font-bold text-green-600">{user?.username}</p>
            </div>

            {/* Email Card */}
            <div className="bg-purple-50 rounded-lg p-6 border-l-4 border-purple-500">
              <p className="text-gray-600 font-semibold mb-2">Email</p>
              <p className="text-2xl font-bold text-purple-600">{user?.email}</p>
            </div>

            {/* Account Created Date Card */}
            <div className="bg-orange-50 rounded-lg p-6 border-l-4 border-orange-500">
              <p className="text-gray-600 font-semibold mb-2">Member Since</p>
              <p className="text-2xl font-bold text-orange-600">
                {/* Format the date nicely */}
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>

          {/* Additional Actions Section */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="flex gap-4 flex-wrap">
              <button className="bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition">
                Edit Profile
              </button>
              <button className="bg-purple-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-purple-600 transition">
                Change Password
              </button>
              <button className="bg-gray-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-600 transition">
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default User;
