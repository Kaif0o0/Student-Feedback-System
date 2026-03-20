import React, { useState } from 'react';

const CourseFeedback = ({ onBack }) => {
  const [formData, setFormData] = useState({
    courseName: '',
    contentQuality: 'Excellent',
    pace: 'Just Right',
    improvements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/feedback/course', {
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
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-red-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-red-800/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg glass-card rounded-2xl p-6 md:p-8 animate-fade-in my-8">
        <h2 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-white">
          Course Evaluation
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Course Name</label>
            <input
              type="text"
              name="courseName"
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600 text-white"
              placeholder="e.g. Data Structures"
              required
              value={formData.courseName}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Content Quality</label>
            <div className="relative">
                <select
                name="contentQuality"
                className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all appearance-none cursor-pointer"
                value={formData.contentQuality}
                onChange={handleChange}
                >
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Average">Average</option>
                <option value="Poor">Poor</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-red-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Pace of Teaching</label>
            <div className="relative">
                <select
                name="pace"
                className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all appearance-none cursor-pointer"
                value={formData.pace}
                onChange={handleChange}
                >
                <option value="Too Fast">Too Fast</option>
                <option value="Just Right">Just Right</option>
                <option value="Too Slow">Too Slow</option>
                </select>
                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-red-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Suggested Improvements</label>
            <textarea
              name="improvements"
              className="w-full bg-gray-950/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder-gray-600 text-white h-32 resize-none"
              placeholder="How can we make this course better?"
              value={formData.improvements}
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

export default CourseFeedback;
