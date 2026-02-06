const mongoose = require('mongoose');

const courseFeedbackSchema = new mongoose.Schema({
    courseName: { type: String, required: true },
    contentQuality: { type: String, required: true },
    pace: { type: String, required: true },
    improvements: { type: String },
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CourseFeedback', courseFeedbackSchema);
