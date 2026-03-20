import React, { useEffect, useState } from 'react';

const TeacherResponses = ({ onBack }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch User Role
        const userRes = await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/user', { credentials: 'include' });
        if (userRes.ok) {
            const userData = await userRes.json();
            // console.log("TeacherResponses - User Data:", userData); // Debug
            if (userData.role === 'admin') setIsAdmin(true);
        }

        // Fetch Teachers List
        const teachersRes = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/teachers-list');
        if (teachersRes.ok) {
            const teachersData = await teachersRes.json();
            setTeachers(teachersData);
        }

        // Fetch Feedbacks
        const res = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/teacher');
        if (res.ok) {
           const data = await res.json();
           setFeedbacks(data);
        }
      } catch (err) {
        // console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
      if (!window.confirm("Are you sure you want to delete this review?")) return;

      try {
          const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/feedback/teacher/${id}`, {
              method: 'DELETE',
              credentials: 'include'
          });
          if (res.ok) {
              setFeedbacks(prev => prev.filter(f => f._id !== id));
          } else {
              alert("Failed to delete review");
          }
      } catch (err) {
        //   console.error("Delete error", err);
          alert("Error deleting review");
      }
  };

  // Filter logic
  const filteredFeedbacks = selectedTeacher 
    ? feedbacks.filter(fb => fb.teacherId && (fb.teacherId._id === selectedTeacher || fb.teacherId === selectedTeacher)) 
    : feedbacks;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-black/95 backdrop-blur z-20">
          <button onClick={onBack} className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2 group">
              <span className="text-xl group-hover:-translate-x-1 transition-transform">&larr;</span> Back
          </button>
          <h1 className="text-2xl font-black tracking-tight text-white hidden md:block">Teacher Insights</h1>
          <div className="w-16"></div>
      </div>

      <div className="flex flex-1 overflow-hidden">
          {/* Sidebar - Teachers List */}
          <div className="w-full md:w-80 border-r border-white/10 overflow-y-auto hidden md:block bg-gray-950/30">
              <div className="p-4 border-b border-white/5 bg-gray-900/50 sticky top-0 backdrop-blur z-10">
                  <h2 className="font-bold text-gray-400 uppercase text-xs tracking-wider">Select Teacher</h2>
              </div>
              <div className="p-2 space-y-1">
                  <button 
                      onClick={() => setSelectedTeacher(null)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${!selectedTeacher ? 'bg-red-600 text-white shadow-lg shadow-red-900/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                  >
                      All Reviews
                  </button>
                  {teachers.map(teacher => (
                      <button 
                          key={teacher._id}
                          onClick={() => setSelectedTeacher(teacher._id)}
                          className={`w-full text-left px-4 py-3 rounded-lg transition-all flex justify-between items-center group ${selectedTeacher === teacher._id ? 'bg-red-600 text-white shadow-lg shadow-red-900/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                      >
                          <span className="font-medium truncate">{teacher.name}</span>
                          <span className="text-xs opacity-50 ml-2 group-hover:opacity-100 transition-opacity">{teacher.subject?.substring(0,3)}</span>
                      </button>
                  ))}
              </div>
          </div>
          
          {/* Mobile Dropdown for Teachers (Visible only on small screens) */}
          <div className="md:hidden p-4 border-b border-white/10">
               <select 
                  className="w-full bg-gray-900 border border-gray-700 text-white p-3 rounded-xl focus:border-red-500 focus:outline-none"
                  value={selectedTeacher || ''}
                  onChange={(e) => setSelectedTeacher(e.target.value || null)}
               >
                   <option value="">All Teachers</option>
                   {teachers.map(t => (
                       <option key={t._id} value={t._id}>{t.name} - {t.subject}</option>
                   ))}
               </select>
          </div>

          {/* Main Content - Reviews Grid */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-black">
              {loading ? (
                 <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                 </div>
              ) : filteredFeedbacks.length === 0 ? (
                 <div className="text-center py-20 bg-gray-900/20 rounded-3xl border border-dashed border-gray-800">
                     <p className="text-gray-500 text-lg">No reviews found for this selection.</p>
                 </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
                  {filteredFeedbacks.map((fb) => (
                    <div key={fb._id} className="glass-card p-6 rounded-2xl hover:border-red-500/30 transition-all duration-300 group relative">
                      <div className="flex justify-between items-start mb-4">
                          <div>
                              <h3 className="font-bold text-xl text-white group-hover:text-red-500 transition-colors">{fb.teacherName}</h3>
                              <p className="text-sm text-gray-400 font-medium uppercase tracking-wide mt-1">{fb.subject}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-lg text-sm font-bold ${Number(fb.rating) >= 8 ? 'bg-green-500/20 text-green-400' : Number(fb.rating) >= 5 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                              {fb.rating}/10
                          </div>
                      </div>
                      <div className="bg-gray-950/50 p-4 rounded-xl mb-6 border border-white/5 relative">
                          <p className="text-gray-300 italic text-sm leading-relaxed">"{fb.comments}"</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                          <span className="text-xs text-gray-500">
                              {new Date(fb.submittedAt).toLocaleDateString()}
                          </span>
                           {isAdmin && (
                              <button 
                                  onClick={() => handleDelete(fb._id)}
                                  className="text-gray-500 hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-all"
                                  title="Delete Review"
                              >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                              </button>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
          </div>
      </div>
    </div>
  );
};
export default TeacherResponses;
