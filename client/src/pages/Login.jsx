import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

/**
 * Login Component
 * 
 * This page allows existing users to log into their account.
 * 
 * What we're learning:
 * 1. Similar to Register - useState, useNavigate, async/await
 * 2. Storing authentication token for future requests
 * 3. Conditional rendering - showing different content based on state
 * 4. Error handling - graceful error messages
 */
function Login() {
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // State for error messages and loading state
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Hook for navigation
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
   * handleLogin - Authenticate user with email and password
   * On success, stores token and redirects to user dashboard
   */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Send login credentials to backend
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      // Handle unsuccessful response
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      // Parse successful response
      const data = await response.json();
      
      // Store authentication token
      // This token will be sent with future requests to prove authentication
      localStorage.setItem('token', data.token);
      
      // Store user information
      localStorage.setItem('user', JSON.stringify({
        id: data.id,
        username: data.username,
        email: data.email,
      }));

      // Redirect to user dashboard/profile page
      navigate('/user');
    } catch (err) {
      setError(err.message);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center p-4">
      {/* Form Container */}
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h1>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email Input */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition disabled:bg-gray-400"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Link to Register Page */}
        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-green-500 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
