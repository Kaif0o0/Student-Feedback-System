import React, { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';

const Home = ({ onLogout, role }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/user', {
            method: 'GET',
            credentials: 'include',
        });
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="animate-spin rounded-full h-24 w-24 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const isAdmin = role === 'admin';

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-500 selection:text-white pb-20 relative overflow-hidden">
       {/* Background Elements */}
       <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/10 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-800/10 rounded-full blur-[150px]"></div>
       </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
            {/* Logo */}
            <div className="text-xl md:text-2xl font-black tracking-tighter cursor-pointer group" onClick={() => navigate('/home')}>
              <span className="text-white group-hover:text-red-500 transition-colors duration-300">Feedback</span>
              <span className="text-red-600">System</span>
              {isAdmin && <span className="hidden sm:inline-block ml-3 text-[10px] font-bold tracking-widest bg-red-600/20 text-red-500 px-2 py-1 rounded border border-red-500/20 uppercase">Admin</span>}
            </div>
            
            <div className="flex items-center space-x-4 md:space-x-6">
                {/* Admin Name */}
                <span className="text-gray-400 font-medium hidden md:block text-sm">
                  Welcome, <span className="text-white font-bold">{user?.username}</span>
                </span>
                
                {/* Logout Button */}
                <button
                  onClick={onLogout}
                  className="bg-gray-900 hover:bg-red-600 border border-gray-700 hover:border-red-500 text-white px-4 py-1.5 md:px-5 md:py-2 rounded-full transition-all duration-300 text-xs md:text-sm font-semibold shadow-lg hover:shadow-red-600/20"
                >
                  Logout
                </button>
            </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="pt-24 md:pt-32"></div>

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-6">
        {/* Welcome Section */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in relative">
          <h1 className="text-4xl md:text-7xl font-black mb-4 md:mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            {isAdmin ? 'Dashboard' : 'Your Voice Matters'}
          </h1>
          <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed px-4">
            {isAdmin 
              ? 'Access real-time insights and feedback submissions from across the institution.' 
              : 'Help us shape the future of learning. Share your honest feedback anonymously and securely.'}
          </p>
        </div>

        {/* Feedback Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto pb-10">
          
          {/* Teacher Feedback Card */}
          <div 
            onClick={() => navigate(isAdmin ? '/teacher-responses' : '/teacher-feedback')}
            className="group relative bg-gray-900/40 backdrop-blur-sm border border-white/5 rounded-3xl p-1 overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-500"
          >
             {/* Hover Gradient Border Effect */}
             <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 via-red-600/0 to-red-600/0 group-hover:from-red-600/20 group-hover:via-transparent group-hover:to-transparent transition-all duration-500"></div>
             
             <div className="bg-gray-950/80 rounded-[22px] p-6 md:p-8 h-full relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-gray-700 flex items-center justify-center mb-6 shadow-2xl group-hover:border-red-500/50 group-hover:shadow-red-900/20 transition-all duration-500">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10 text-gray-300 group-hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
                     {isAdmin ? 'Teacher Insights' : 'Teacher Feedback'}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 md:mb-8">
                    {isAdmin ? 'Analyze performance ratings and comments.' : 'Rate your instructors and evaluation methods.'}
                </p>
                <span className="mt-auto inline-flex items-center text-red-500 font-semibold text-sm uppercase tracking-wider group-hover:gap-2 transition-all">
                     {isAdmin ? 'View Data' : 'Start Survey'} <span>&rarr;</span>
                </span>
             </div>
          </div>

          {/* Faculty Feedback Card */}
          <div 
            onClick={() => navigate(isAdmin ? '/faculty-responses' : '/faculty-feedback')}
            className="group relative bg-gray-900/40 backdrop-blur-sm border border-white/5 rounded-3xl p-1 overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-500"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 via-red-600/0 to-red-600/0 group-hover:from-red-600/20 group-hover:via-transparent group-hover:to-transparent transition-all duration-500"></div>
             
             <div className="bg-gray-950/80 rounded-[22px] p-6 md:p-8 h-full relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-gray-700 flex items-center justify-center mb-6 shadow-2xl group-hover:border-red-500/50 group-hover:shadow-red-900/20 transition-all duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10 text-gray-300 group-hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
                    {isAdmin ? 'Faculty Reports' : 'Faculty Feedback'}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 md:mb-8">
                    {isAdmin ? 'Monitor infrastructure and admin feedback.' : 'Review infrastructure and administration support.'}
                </p>
                <span className="mt-auto inline-flex items-center text-red-500 font-semibold text-sm uppercase tracking-wider group-hover:gap-2 transition-all">
                     {isAdmin ? 'View Data' : 'Start Survey'} <span>&rarr;</span>
                </span>
             </div>
          </div>

           {/* Course Feedback Card */}
           <div 
            onClick={() => navigate(isAdmin ? '/course-responses' : '/course-feedback')}
            className="group relative bg-gray-900/40 backdrop-blur-sm border border-white/5 rounded-3xl p-1 overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-500"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 via-red-600/0 to-red-600/0 group-hover:from-red-600/20 group-hover:via-transparent group-hover:to-transparent transition-all duration-500"></div>
             
             <div className="bg-gray-950/80 rounded-[22px] p-6 md:p-8 h-full relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-gray-700 flex items-center justify-center mb-6 shadow-2xl group-hover:border-red-500/50 group-hover:shadow-red-900/20 transition-all duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10 text-gray-300 group-hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
                     {isAdmin ? 'Course Analytics' : 'Course Feedback'}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 md:mb-8">
                     {isAdmin ? 'Track curriculum satisfaction trends.' : 'Evaluate course content and teaching pace.'}
                </p>
                <span className="mt-auto inline-flex items-center text-red-500 font-semibold text-sm uppercase tracking-wider group-hover:gap-2 transition-all">
                     {isAdmin ? 'View Data' : 'Start Survey'} <span>&rarr;</span>
                </span>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Home;