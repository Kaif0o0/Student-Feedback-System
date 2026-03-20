const express = require('express');
const router = express.Router();
const TeacherFeedback = require('../models/teacherFeedback.model');
const FacultyFeedback = require('../models/facultyFeedback.model');
const CourseFeedback = require('../models/courseFeedback.model');
const Teacher = require('../models/teacher.model'); // Import Teacher Model
const jwt = require('jsonwebtoken');

// Middleware to verify token and get user
const verifyToken = (req, res, next) => {
    const { token } = req.cookies;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid Token" });
    }
};

// --- PUBLIC / STUDENT ROUTES ---

// GET All Teachers (for Dropdown)
router.get('/teachers-list', async (req, res) => {
    try {
        const teachers = await Teacher.find({}, 'name subject _id'); // select specific fields
        res.status(200).json(teachers);
    } catch (error) {
        res.status(500).json({ message: "Error fetching teachers list" });
    }
});

// Teacher Feedback
router.post('/teacher', verifyToken, async (req, res) => {
    try {
        const { teacherId } = req.body;
        const userId = req.user.id; // From verifyToken

        console.log("--- Debug Teacher Feedback ---");
        console.log("Request Body:", req.body);
        console.log("User ID from Token:", userId);
        console.log("Teacher ID:", teacherId);

        const existingFeedback = await TeacherFeedback.findOne({ teacherId, userId });
        console.log("Existing Feedback Found:", existingFeedback);

        if (existingFeedback) {
            console.log("Duplicate found! Rejecting.");
            return res.status(400).json({ message: 'You have already reviewed this teacher' });
        }

        // Now expects teacherId in body
        const newFeedback = await TeacherFeedback.create({ ...req.body, userId });
        console.log("New Feedback Created:", newFeedback._id);
        res.status(201).json({ message: 'Teacher feedback submitted' });
    } catch (error) {
        console.error("Error submitting feedback:", error); // Log for debugging
        res.status(500).json({ message: 'Error submitting teacher feedback' });
    }
});

router.get('/teacher', async (req, res) => {
    try {
        // This is the public list of ALL reviews. 
        // Maybe we should populate teacher name to ensure it matches current DB, 
        // but existing frontend expects flat structure. 
        // We'll keep it as is, or populate if we want dynamic names.
        // For now, let's simple sorting.
        const feedback = await TeacherFeedback.find().sort({ submittedAt: -1 }).populate('teacherId', 'name subject'); 
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching teacher feedback' });
    }
});

// Faculty Feedback
router.post('/faculty', verifyToken, async (req, res) => {
    try {
        const { department } = req.body;
        const userId = req.user.id;

        const existingFeedback = await FacultyFeedback.findOne({ department, userId });
        if (existingFeedback) {
            return res.status(400).json({ message: 'You have already reviewed this department' });
        }

        await FacultyFeedback.create({ ...req.body, userId });
        res.status(201).json({ message: 'Faculty feedback submitted' });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting faculty feedback' });
    }
});

router.get('/faculty', async (req, res) => {
    try {
        const feedback = await FacultyFeedback.find().sort({ submittedAt: -1 });
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching faculty feedback' });
    }
});

// Course Feedback
router.post('/course', verifyToken, async (req, res) => {
    try {
        const { courseName } = req.body;
        const userId = req.user.id;

        const existingFeedback = await CourseFeedback.findOne({ courseName, userId });
        if (existingFeedback) {
            return res.status(400).json({ message: 'You have already reviewed this course' });
        }

        await CourseFeedback.create({ ...req.body, userId });
        res.status(201).json({ message: 'Course feedback submitted' });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting course feedback' });
    }
});

router.get('/course', async (req, res) => {
    try {
        const feedback = await CourseFeedback.find().sort({ submittedAt: -1 });
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching course feedback' });
    }
});


// --- DELETE ROUTES (Admin Only) ---

router.delete('/teacher/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ message: "Admin access required" });
        await TeacherFeedback.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Feedback deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting feedback" });
    }
});

router.delete('/faculty/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ message: "Admin access required" });
        await FacultyFeedback.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Feedback deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting feedback" });
    }
});

router.delete('/course/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ message: "Admin access required" });
        await CourseFeedback.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Feedback deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting feedback" });
    }
});


// --- TEACHER DASHBOARD ROUTES ---

router.get('/teacher-dashboard', verifyToken, async (req, res) => {
    try {
        // verifyToken sets req.user. { id, role }
        
        if (req.user.role !== 'teacher') {
            return res.status(403).json({ message: "Access denied. Teachers only." });
        }

        // Find the Teacher Profile claimed by this user
        const teacherProfile = await Teacher.findOne({ claimedBy: req.user.id });

        if (!teacherProfile) {
            return res.status(404).json({ message: "Teacher Profile not linked." });
        }

        // Fetch reviews for this teacherId
        const reviews = await TeacherFeedback.find({ teacherId: teacherProfile._id }).sort({ submittedAt: -1 });

        // Calculate Average Rating
        const totalRating = reviews.reduce((acc, curr) => acc + curr.rating, 0);
        const averageRating = reviews.length > 0 ? (totalRating / reviews.length).toFixed(1) : 0;

        // Calculate Rating Table/Dist (e.g. how many 10s, 9s...)
        const distribution = {};
        reviews.forEach(r => {
            distribution[r.rating] = (distribution[r.rating] || 0) + 1;
        });

        res.status(200).json({
            profile: teacherProfile,
            reviews,
            stats: {
                averageRating,
                totalReviews: reviews.length,
                distribution
            }
        });

    } catch (error) {
        // console.error("Dashboard Error", error);
        res.status(500).json({ message: "Error fetching dashboard data" });
    }
});

module.exports = router;
