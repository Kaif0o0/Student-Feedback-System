const express = require('express');
const userModel = require('../models/user.model');
const AdminModel = require('../models/admin.model');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/register', async (req, res) => {
    console.log("Register Request Body:", req.body); // Debug Log
    const { username, password, role, secretKey } = req.body;

    try {
        const existingUser = await userModel.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists" });
        }

        if (role === 'admin') {
            if (secretKey !== process.env.ADMIN_SECRET_KEY) {
                return res.status(403).json({ message: "Invalid Admin Secret Key" });
            }
        }

        let user;
        if (role === 'admin') {
            user = await AdminModel.create({ username, password });
        } else if (role === 'teacher') {
             // teacherSecretKey provided by user (the "access code" for the portal generally)
             if (secretKey !== process.env.TEACHER_SECRET_KEY && secretKey !== "TEACHERS_ONLY_123") { // fallback hardcode for demo
                 return res.status(403).json({ message: "Invalid Teacher Portal Key" });
             }
             
             const { fullName, subject } = req.body;
             if (!fullName || !subject) {
                 return res.status(400).json({ message: "Full Name and Subject are required for Teacher registration" });
             }

             const TeacherModel = require('../models/teacher.model');
             
             // Auto-generate Teacher Code serially
             // Find the last teacher to determine ID
             const lastTeacher = await TeacherModel.findOne().sort({ _id: -1 }); 
             let newCode = "T-101";
             if (lastTeacher && lastTeacher.teacherCode) {
                 const lastCodeNum = parseInt(lastTeacher.teacherCode.split('-')[1]);
                 if (!isNaN(lastCodeNum)) {
                    newCode = `T-${lastCodeNum + 1}`;
                 }
             }

             // Create Teacher Profile
             const teacherProfile = await TeacherModel.create({
                 name: fullName,
                 subject: subject,
                 teacherCode: newCode,
                 isClaimed: true
                 // claimedBy will be set after user creation
             });

             user = await userModel.create({ username, password, role: 'teacher' }); 
            
             // Link User to Teacher
             teacherProfile.claimedBy = user._id;
             await teacherProfile.save();

        } else {
            user = await userModel.create({ username, password });
        }

        const token = jwt.sign({
            id: user._id,
            role: role || 'student'
        }, process.env.JWT_SECRET);

        // Set cookie
        // Fix: On localhost, SameSite=None requires Secure=True, but Secure=True requires HTTPS.
        // So for dev (HTTP), we must use SameSite=Lax.
        const isProduction = process.env.NODE_ENV === 'production';
        
        res.cookie('token', token, { 
            httpOnly: true, 
            sameSite: isProduction ? 'none' : 'lax', 
            secure: isProduction, 
            maxAge: 7 * 24 * 60 * 60 * 1000 
        })

        res.status(201).json({
            message: 'User created successfully',
            user,
            role: role || 'student'
        });
    } catch (error) {
        // console.error("Register Error", error);
        res.status(500).json({ message: error.message || "Error registering user" });
    }
});

router.post('/login', async (req, res) => {
    const { username, password, role, secretKey } = req.body;
    // console.log(`[LOGIN ATTEMPT] Username: ${username}, Role requested: ${role}`);

    try {
        if (role === 'admin') {
             if (secretKey !== process.env.ADMIN_SECRET_KEY) {
                // console.log("[LOGIN FAIL] Invalid Admin Secret Key");
                return res.status(403).json({ message: "Invalid Admin Secret Key" });
            }
            // Proceed to admin login check
        }
        
        let user;
        if (role === 'admin') {
            user = await AdminModel.findOne({ username });
        } else {
            user = await userModel.findOne({ username });
        }

        if (!user) {
            // console.log("[LOGIN FAIL] User not found");
            return res.status(401).json({
                message: 'Invalid credentials',
            });
        }
        
        // Ensure the db user's role matches the requested role (unless logging in as admin)
        if (role !== 'admin' && user.role !== role) {
             return res.status(401).json({ 
                 message: 'Invalid role selected for this user' 
             });
        }

        // console.log(`[LOGIN DETAILS] Found user: ${user.username}, Role: ${user.role}`);

        const isPassword = password === user.password; // Plain text comparison for now

        if (!isPassword) {
            // console.log("[LOGIN FAIL] Password mismatch");
            return res.status(401).json({
                message: 'Invalid password',
            });
        }
        // ... rest of logic


        const token = jwt.sign({
            id: user._id,
            role: (role === 'admin') ? 'admin' : (user.role || 'student') 
        }, process.env.JWT_SECRET);

        const isProduction = process.env.NODE_ENV === 'production';

        res.cookie('token', token, { 
            httpOnly: true, 
            sameSite: isProduction ? 'none' : 'lax', 
            secure: isProduction, 
            maxAge: 7 * 24 * 60 * 60 * 1000 
        })

        res.status(200).json({
            message: 'Login successful',
            user,
            role: (role === 'admin') ? 'admin' : (user.role || 'student')
        });
    } catch (error) {
        //  console.error("Login Error", error);
         res.status(500).json({ message: "Error logging in" });
    }
});

router.get('/user', async (req, res) => {
    const { token } = req.cookies;

    if (!token) {
        return res.status(200).json({
            isLoggedIn: false,
            message: 'No token',
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        let user;
        
        if (decoded.role === 'admin') {
            user = await AdminModel.findById(decoded.id);
        } else {
            user = await userModel.findById(decoded.id);
        }

        if (!user) {
             return res.status(200).json({ isLoggedIn: false, message: "User not found" });
        }

        res.status(200).json({
            isLoggedIn: true,
            message: 'User found',
            user,
            role: decoded.role 
        })
    } catch (err) {
        res.status(200).json({
            isLoggedIn: false,
            message: 'Invalid Token',
        });
    }
})

router.get('/logout', (req, res) => {
    const isProduction = process.env.NODE_ENV === 'production';
    res.clearCookie('token', { 
        sameSite: isProduction ? 'none' : 'lax', 
        secure: isProduction 
    })

    res.status(200).json({
        message: "user logged out successfully"
    })
})

module.exports = router;


