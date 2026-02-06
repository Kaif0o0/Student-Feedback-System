import React, { useEffect, useState } from 'react';

const FacultyResponses = ({ onBack }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
         // Fetch User Role
         const userRes = await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/user', { credentials: 'include' });
         if (userRes.ok) {
             const userData = await userRes.json();
             console.log("FacultyResponses - User Data:", userData); // Debug
             if (userData.role === 'admin') setIsAdmin(true);
         }

        const res = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/faculty');
         if (res.ok) {
           const data = await res.json();
           setFeedbacks(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/feedback/faculty/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        });
        if (res.ok) {
            setFeedbacks(prev => prev.filter(f => f._id !== id));
        } else {
            alert("Failed to delete review");
        }
    } catch (err) {
        console.error("Delete error", err);
        alert("Error deleting review");
    }
 };

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto animate-slide-up">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 mb-6 md:mb-8 pb-4 border-b border-white/10">
             <button onClick={onBack} className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2 group">
                <span className="text-xl group-hover:-translate-x-1 transition-transform">&larr;</span> Back
            </button>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">Faculty Reports</h1>
            <div className="hidden md:block w-32"></div>
        </div>
        
        {loading ? (
             <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
        ) : feedbacks.length === 0 ? (
            <div className="text-center py-20 bg-gray-900/40 rounded-3xl border border-dashed border-gray-800">
               <p className="text-gray-500 text-lg">No feedback found.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feedbacks.map((fb) => (
              <div key={fb._id} className="glass-card p-6 rounded-2xl hover:border-red-500/30 transition-all duration-300 group">
                <div className="mb-6 border-b border-white/5 pb-4">
                    <span className="bg-red-500/10 text-red-500 font-bold px-3 py-1 rounded text-xs uppercase tracking-widest border border-red-500/20">
                        {fb.department}
                    </span>
                </div>
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center bg-gray-950/30 p-2 rounded">
                        <span className="text-gray-400 text-sm">Infrastructure</span>
                        <div className="flex gap-1">
                             {[...Array(5)].map((_, i) => (
                                <div key={i} className={`w-2 h-2 rounded-full ${i < fb.infrastructure ? 'bg-red-500' : 'bg-gray-800'}`}></div>
                             ))}
                        </div>
                    </div>
                    <div className="flex justify-between items-center bg-gray-950/30 p-2 rounded">
                        <span className="text-gray-400 text-sm">Admin Support</span>
                        <div className="flex gap-1">
                             {[...Array(5)].map((_, i) => (
                                <div key={i} className={`w-2 h-2 rounded-full ${i < fb.adminSupport ? 'bg-red-500' : 'bg-gray-800'}`}></div>
                             ))}
                        </div>
                    </div>
                </div>
                
                 <div className="bg-gray-950/50 p-4 rounded-xl mb-2 border border-white/5 relative">
                    <p className="text-gray-300 italic text-sm">"{fb.suggestions}"</p>
                    {isAdmin && (
                        <button 
                            onClick={() => handleDelete(fb._id)}
                            className="absolute bottom-2 right-2 text-red-500 hover:text-red-400 hover:bg-red-500/10 p-1.5 rounded-full transition-all"
                            title="Delete Review"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    )}
                </div>

                <div className="mt-4 text-xs text-gray-500 text-right">
                    Submitted: {new Date(fb.submittedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default FacultyResponses;
