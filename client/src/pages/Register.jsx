import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

/**
 * Register Component
 * 
 * This page allows new users to create an account.
 * 
 * What we're learning:
 * 1. useState hook - manages form input state
 * 2. useNavigate hook - programmatic navigation after successful registration
 * 3. Async/await - handling API calls
 * 4. Form validation - checking required fields
 * 5. Error handling - displaying error messages to user
 */
function Register() {
  // useState creates state variables. First value is the current state, second is a function to update it
  // We're creating state for username, email, and password
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // State to store and display error messages
  const [error, setError] = useState('');
  
  // State to show loading indicator while API request is in progress
  const [loading, setLoading] = useState(false);
  
  // useNavigate hook allows us to programmatically navigate to different routes
  const navigate = useNavigate();

  // Check if user is already logged in
  // If they are, redirect them to the user dashboard
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // User is already logged in, redirect to dashboard
      navigate('/user', { replace: true });
    }
  }, [navigate]); // Run when component loads

  /**
   * handleRegister - Function to handle form submission
   * This is an async function because we need to wait for the API response
   */
  const handleRegister = async (e) => {
    // preventDefault stops the form from doing its default action (page reload)
    e.preventDefault();
    
    // Clear any previous errors when user tries again
    setError('');
    
    // Show loading state
    setLoading(true);

    try {
      // Make a POST request to the backend register endpoint
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Tell server we're sending JSON
        },
        // Convert form data to JSON string
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      // Check if response is successful (status 201 Created)
      if (!response.ok) {
        // If not ok, parse the error message from response
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed');
      }

      // Parse the successful response as JSON
      const data = await response.json();
      
      // Store the token in localStorage for future API calls
      // This token proves the user is authenticated
      localStorage.setItem('token', data.token);
      
      // Store user info in localStorage (optional, helps with quick access)
      localStorage.setItem('user', JSON.stringify({
        id: data.id,
        username: data.username,
        email: data.email,
      }));

      // Navigate to login page after successful registration
      // You could also go directly to user page if you prefer
      navigate('/login');
    } catch (err) {
      // If any error occurs, display it to the user
      setError(err.message);
      console.error('Registration error:', err);
    } finally {
      // Always hide loading state when request is complete (success or error)
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      {/* Container for the form */}
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h1>

        {/* Error Message Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          {/* Username Input */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              // onChange fires every time user types, updating the state
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading} // Disable button while loading
            className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        {/* Link to Login Page */}
        <p className="text-center text-gray-600 mt-4">
          Already have an account?{' '}
          {/* Link component from react-router-dom for client-side navigation */}
          <Link to="/login" className="text-blue-500 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
