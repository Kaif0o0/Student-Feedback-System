import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import TeacherFeedback from './pages/TeacherFeedback';
import FacultyFeedback from './pages/FacultyFeedback';
import CourseFeedback from './pages/CourseFeedback';
import TeacherResponses from './pages/TeacherResponses';
import FacultyResponses from './pages/FacultyResponses';
import CourseResponses from './pages/CourseResponses';

import TeacherDashboard from './pages/TeacherDashboard';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState('student');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/user', {
          method: 'GET',
          credentials: 'include',
        });

        if (response.ok) {
          const data = await response.json();
          
          if (data.isLoggedIn) {
              setIsLoggedIn(true);
              const role = data.role || 'student';
              setUserRole(role);
              
              // Redirect logic based on role
              const publicPaths = ['/login', '/signup', '/', '/teacher-login', '/teacher-signup']; // keep old paths in check just in case
              if (publicPaths.includes(location.pathname)) {
                  if (role === 'teacher') {
                      navigate('/teacher-dashboard');
                  } else {
                      navigate('/home');
                  }
              }
          } else {
             // Not logged in (but server responded 200)
              setIsLoggedIn(false);
              const publicPaths = ['/login', '/signup'];
              if (!publicPaths.includes(location.pathname)) {
                   navigate('/login');
              }
          }

        } else {
            // Fallback for actual server errors
          setIsLoggedIn(false);
          const publicPaths = ['/login', '/signup'];
          if (!publicPaths.includes(location.pathname)) {
              navigate('/login');
          }
        }
      } catch (error) {
        console.error("Failed to check authentication", error);
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = (role = 'student') => {
      setIsLoggedIn(true);
      setUserRole(role);
  };

  const handleLogout = async () => {
    try {
      await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/logout', { method: 'GET', credentials: 'include' });
      setIsLoggedIn(false);
      setUserRole('student');
      navigate('/login');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <div className="text-2xl font-bold text-red-600 animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes */}
        <Route 
            path="/home" 
            element={isLoggedIn ? <Home onLogout={handleLogout} role={userRole} /> : <Navigate to="/login" />} 
        />
        <Route 
             path="/teacher-dashboard"
             element={isLoggedIn && userRole === 'teacher' ? <TeacherDashboard onLogout={handleLogout} /> : <Navigate to="/login" />}
        />

        <Route 
            path="/teacher-feedback" 
            element={isLoggedIn ? <TeacherFeedback onBack={() => navigate('/home')} /> : <Navigate to="/login" />} 
        />
        <Route 
            path="/faculty-feedback" 
            element={isLoggedIn ? <FacultyFeedback onBack={() => navigate('/home')} /> : <Navigate to="/login" />} 
        />
        <Route 
            path="/course-feedback" 
            element={isLoggedIn ? <CourseFeedback onBack={() => navigate('/home')} /> : <Navigate to="/login" />} 
        />
        <Route 
            path="/teacher-responses" 
            element={isLoggedIn ? <TeacherResponses onBack={() => navigate('/home')} /> : <Navigate to="/login" />} 
        />
        <Route 
            path="/faculty-responses" 
            element={isLoggedIn ? <FacultyResponses onBack={() => navigate('/home')} /> : <Navigate to="/login" />} 
        />
        <Route 
            path="/course-responses" 
            element={isLoggedIn ? <CourseResponses onBack={() => navigate('/home')} /> : <Navigate to="/login" />} 
        />
        
        <Route path="/" element={<Navigate to={isLoggedIn ? (userRole === 'teacher' ? "/teacher-dashboard" : "/home") : "/login"} />} />
        <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/login"} />} />
      </Routes>
    </div>
  );
};

export default App;