import React, { useState } from 'react';

const FacultyFeedback = ({ onBack }) => {
  const [formData, setFormData] = useState({
    department: '',
    infrastructure: '5',
    adminSupport: '5',
    suggestions: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/faculty', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Send cookies
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Feedback submitted successfully!');
        onBack();
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to submit feedback.');
      }
    } catch (error) {
      alert('Error submitting feedback.');
    } finally {
        setIsSubmitting(false);
    }
  };

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-y-auto">
       {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-red-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-800/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg glass-card rounded-2xl p-6 md:p-8 animate-fade-in my-8">
        <h2 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-white">
          Faculty & Admin
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Department</label>
            <input
              type="text"
              name="department"
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600 text-white"
              placeholder="e.g. Computer Science"
              required
              value={formData.department}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Infrastructure Rating (1-5)</label>
            <div className="flex items-center gap-4">
                 <input
                type="range"
                name="infrastructure"
                min="1"
                max="5"
                className="w-full accent-red-600 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
                value={formData.infrastructure}
                onChange={handleChange}
                />
                <span className="text-xl font-bold text-red-500 min-w-[2rem] text-center">{formData.infrastructure}</span>
            </div>
          </div>

          <div>
             <label className="block text-gray-400 text-sm font-medium mb-2">Teacher Support Rating (1-5)</label>
             <div className="flex items-center gap-4">
                 <input
                type="range"
                name="adminSupport"
                min="1"
                max="5"
                className="w-full accent-red-600 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
                value={formData.adminSupport}
                onChange={handleChange}
                />
                <span className="text-xl font-bold text-red-500 min-w-[2rem] text-center">{formData.adminSupport}</span>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Suggestions</label>
            <textarea
              name="suggestions"
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600 text-white h-32 resize-none"
              placeholder="Any suggestions for improvement?"
              value={formData.suggestions}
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

export default FacultyFeedback;
