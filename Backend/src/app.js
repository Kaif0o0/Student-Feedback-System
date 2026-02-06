const express = require('express');
const authRoutes = require('./routes/auth.routes');
const cookiePaser = require('cookie-parser')
const cors = require('cors')

const feedbackRoutes = require('./routes/feedback.routes');

const app = express();

// Allowlist for development and a flexible client URL from env
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const allowedOrigins = [CLIENT_URL, 'http://localhost:5174'];

app.use(cors({
  credentials: true,
  origin: function (origin, callback) {
    // allow requests with no origin (e.g., curl, Postman)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

app.use(express.json());
app.use(cookiePaser())

app.use('/auth', authRoutes);
app.use('/feedback', feedbackRoutes);


module.exports = app;