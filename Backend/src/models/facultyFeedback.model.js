const mongoose = require('mongoose');

const facultyFeedbackSchema = new mongoose.Schema({
    department: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    infrastructure: { type: Number, required: true, min: 1, max: 5 },
    adminSupport: { type: Number, required: true, min: 1, max: 5 },
    suggestions: { type: String },
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FacultyFeedback', facultyFeedbackSchema);
