import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [secretKey, setSecretKey] = useState(''); // New state for secret key
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, role, secretKey }), // Include secretKey
        credentials: 'include'
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Login successful! Redirecting to ${data.role === 'teacher' ? 'Dashboard' : 'Home'}...`);
        
        // Update parent state immediately
        onLoginSuccess(data.role);

        setTimeout(() => {
             if (data.role === 'teacher') {
                navigate('/teacher-dashboard');
             } else {
                navigate('/home');
             }
        }, 1500); 
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred. Please try again.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-y-auto py-8 md:py-0">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[20%] left-[20%] w-[50%] h-[50%] bg-red-900/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[50%] h-[50%] bg-red-800/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="relative z-10 w-full max-w-md p-6 md:p-8 glass-card rounded-2xl animate-fade-in mx-4">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6 md:mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white">
          Welcome Back
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
             <label className="block text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600"
              placeholder="••••••••"
              required
            />
          </div>

          <div>
             <label className="block text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">Login As</label>
             <div className="relative">
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all appearance-none cursor-pointer"
                >
                    <option value="student">Student</option>
                    <option value="admin">Admin</option>
                    <option value="teacher">Teacher</option>
                </select>
                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-red-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
             </div>
          </div>
        
          {/* Secret Key Input for Admin or Teacher */}
          {(role === 'admin') && (
            <div className="animate-fade-in">
                <label className="block text-red-400 text-sm font-medium mb-2 uppercase tracking-wider">Admin Secret Key</label>
                <input
                type="password"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="w-full bg-red-950/20 border border-red-500/50 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-red-300/50"
                placeholder="Enter admin secret key"
                required
                />
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-red-900/50 hover:scale-[1.02] active:scale-95 transition-all duration-300 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
                <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Logging in...
                </span>
            ) : 'Login'}
          </button>
        </form>

        {error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg animate-fade-in">
                <p className="text-red-400 text-center font-medium">{error}</p>
            </div>
        )}
        
        {message && (
             <div className="mt-6 p-4 bg-green-500/10 border border-green-500/50 rounded-lg animate-fade-in">
                <p className="text-green-400 text-center font-medium">{message}</p>
            </div>
        )}

        <div className="mt-8 text-center">
            <p className="text-gray-500">
                Don't have an account?{' '}
                <a href="/signup" className="text-red-500 hover:text-red-400 font-bold hover:underline transition-all">Sign Up</a>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;