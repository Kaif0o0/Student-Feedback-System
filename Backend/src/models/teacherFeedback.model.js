const mongoose = require('mongoose');

const teacherFeedbackSchema = new mongoose.Schema({
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true }, // Link to Teacher Profile
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Link to Student/User

    teacherName: { type: String, required: true }, // Keep generic name for display or historical reasons, or just rely on populate
    subject: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 10 },
    comments: { type: String },
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TeacherFeedback', teacherFeedbackSchema);
