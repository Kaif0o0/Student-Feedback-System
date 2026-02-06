const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: { type: String, default: 'student', enum: ['student', 'teacher'] }
})

const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;