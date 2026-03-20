
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherFeedback = ({ onBack }) => {
  /* eslint-disable no-unused-vars */
  const [formData, setFormData] = useState({
    teacherId: '',
    teacherName: '',
    subject: '',
    rating: 5,
    comments: ''
  });
  
  const [teachers, setTeachers] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeachers = async () => {
        try {
            const res = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/teachers-list');
            if (res.ok) {
                const data = await res.json();
                setTeachers(data);
            }
        } catch (err) {
            console.error(err);
        }
    };
    fetchTeachers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'teacherId') {
        // Find selected teacher to auto-fill name and subject
        const selectedTeacher = teachers.find(t => t._id === value);
        if (selectedTeacher) {
            setFormData(prev => ({
                ...prev,
                teacherId: value,
                teacherName: selectedTeacher.name,
                subject: selectedTeacher.subject
            }));
        } else {
            // If no teacher is selected (e.g., "Choose a teacher..." option), clear related fields
            setFormData(prev => ({
                ...prev,
                teacherId: '',
                teacherName: '',
                subject: ''
            }));
        }
    } else {
        setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.teacherId) {
        alert("Please select a teacher");
        return;
    }
    
    setIsSubmitting(true);
    // ... rest of submit logic
    try {
      const res = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // Send cookies
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('Feedback submitted!');
        onBack();
      } else {
        const errorData = await res.json();
        alert(errorData.message || 'Error submitting feedback');
      }
    } catch (err) {
      console.error(err);
      alert('Error submitting feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-y-auto">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[20%] right-[20%] w-[40%] h-[40%] bg-red-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[40%] h-[40%] bg-red-800/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg glass-card rounded-2xl p-6 md:p-8 animate-fade-in my-8">
        <h2 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-white">
          Teacher Feedback
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Select Teacher</label>
            <div className="relative">
                <select
                    name="teacherId"
                    value={formData.teacherId}
                    onChange={handleChange}
                    className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all appearance-none cursor-pointer"
                    required
                >
                    <option value="" disabled>Choose a teacher...</option>
                    {teachers.map(t => (
                        <option key={t._id} value={t._id} className="text-black">{t.name}</option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-red-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Subject</label>
            <input
              type="text"
              name="subject"
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600 text-gray-400 cursor-not-allowed"
              placeholder="Subject auto-filled"
              required
              value={formData.subject}
              readOnly 
            />
          </div>

          <div>
             <label className="block text-gray-400 text-sm font-medium mb-2">Rating (1-10)</label>
             <div className="flex items-center gap-4">
                 <input
                type="range"
                name="rating"
                min="1"
                max="10"
                className="w-full accent-red-600 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
                value={formData.rating}
                onChange={handleChange}
                />
                <span className="text-xl font-bold text-red-500 min-w-[2rem] text-center">{formData.rating}</span>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Comments</label>
            <textarea
              name="comments"
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600 text-white h-32 resize-none"
              placeholder="Share your thoughts..."
              value={formData.comments}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="flex flex-col-reverse md:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="w-full md:flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:flex-1 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-red-900/50 hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-70"
            >
               {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherFeedback;
