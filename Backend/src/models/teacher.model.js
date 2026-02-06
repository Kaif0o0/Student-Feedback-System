const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    name: { type: String, required: true },
    subject: { type: String, required: true },
    email: { type: String }, // Optional, for display
    // teacherId could be a simple string ID like "T001" or we can rely on _id. 
    // The user requested "unique teacherid". Let's use a custom string for clarity or just _id.
    // Let's us a custom string `teacherRefId` for easy selection/matching.
    teacherCode: { type: String, required: true, unique: true }, // e.g., T-101
    isClaimed: { type: Boolean, default: false }, // To mark if a user account has claimed this profile
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } 
});

module.exports = mongoose.model('Teacher', teacherSchema);
