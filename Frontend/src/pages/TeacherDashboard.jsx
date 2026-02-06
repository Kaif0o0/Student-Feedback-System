import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = ({ onLogout }) => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const res = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/teacher-dashboard', {
                    credentials: 'include'
                });
                
                if (res.status === 401 || res.status === 403) {
                    onLogout();
                    return;
                }

                if (res.ok) {
                    const data = await res.json();
                    setDashboardData(data);
                } else {
                    setError('Failed to load dashboard data');
                }
            } catch (err) {
                console.error(err);
                setError('Error connecting to server');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, [navigate]);



    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl text-red-500 mb-4">Error</h2>
                    <p className="text-gray-400">{error}</p>
                    <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-gray-800 rounded hover:bg-gray-700">Retry</button>
                </div>
            </div>
        );
    }

    if (!dashboardData) {
        return null; // Or a loading spinner, but handled above
    }

    const { profile, reviews, stats } = dashboardData;

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-8">
            <div className="max-w-7xl mx-auto animate-fade-in">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-6 border-b border-white/10 gap-4">
                    <div>
                         <h1 className="text-3xl md:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-white">
                            Hello, {profile.name}
                        </h1>
                        <p className="text-gray-400 mt-1">{profile.subject}</p>
                    </div>
                    <button 
                        onClick={onLogout}
                        className="px-6 py-2 bg-red-900/20 text-red-500 border border-red-500/30 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-105"
                    >
                        Sign Out
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="glass-card p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-gray-900 to-black">
                        <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">Average Rating</h3>
                        <div className="flex items-end gap-3">
                            <span className="text-5xl font-black text-white">{stats.averageRating}</span>
                            <span className="text-xl text-gray-500 mb-2">/ 10</span>
                        </div>
                    </div>
                    <div className="glass-card p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-gray-900 to-black">
                         <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">Total Reviews</h3>
                         <div className="flex items-end gap-3">
                            <span className="text-5xl font-black text-white">{stats.totalReviews}</span>
                            <span className="text-xl text-gray-500 mb-2">feedbacks</span>
                        </div>
                    </div>
                </div>

                {/* Charts & Reviews Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Rating Distribution Chart */}
                    <div className="lg:col-span-1 glass-card p-6 rounded-2xl h-fit sticky top-8">
                        <h3 className="text-xl font-bold mb-6 text-white border-l-4 border-red-500 pl-3">Rating Distribution</h3>
                        <div className="space-y-4">
                            {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(score => {
                                const count = stats.distribution[score] || 0;
                                const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
                                return (
                                    <div key={score} className="flex items-center gap-3 text-sm">
                                        <span className="w-6 text-gray-400 font-mono">{score}</span>
                                        <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all duration-1000"
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                        <span className="w-8 text-right text-gray-500">{count}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Recent Reviews List */}
                    <div className="lg:col-span-2 space-y-6">
                         <h3 className="text-xl font-bold mb-4 text-white border-l-4 border-red-500 pl-3">Recent Feedback</h3>
                         {reviews.length === 0 ? (
                             <div className="text-center py-20 bg-gray-900/30 rounded-2xl border border-dashed border-gray-800">
                                 <p className="text-gray-500">No reviews yet.</p>
                             </div>
                         ) : (
                             reviews.map(review => (
                                 <div key={review._id} className="glass-card p-6 rounded-2xl hover:border-red-500/20 transition-all duration-300">
                                     <div className="flex justify-between items-start mb-4">
                                         <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                             review.rating >= 8 ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                             review.rating >= 5 ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                             'bg-red-500/10 text-red-400 border-red-500/20'
                                         }`}>
                                             Rating: {review.rating}/10
                                         </span>
                                         <span className="text-gray-500 text-xs">
                                             {new Date(review.submittedAt).toLocaleDateString()}
                                         </span>
                                     </div>
                                     <p className="text-gray-300 leading-relaxed">"{review.comments}"</p>
                                 </div>
                             ))
                         )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TeacherDashboard;
