const mongoose = require('mongoose');
require('dotenv').config({ path: 'c:/Users/ka950/Desktop/CLG - PROJECT/backend/.env' });

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: { type: String, default: 'student', enum: ['student', 'teacher'] }
});
const UserModel = mongoose.model('User', userSchema);

const teacherSchema = new mongoose.Schema({
    name: { type: String, required: true },
    subject: { type: String, required: true },
    teacherCode: { type: String, required: true, unique: true },
    isClaimed: { type: Boolean, default: false },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } 
});
const TeacherModel = mongoose.model('Teacher', teacherSchema);

async function check() {
    await mongoose.connect(process.env.MONGO_URI || "mongodb+srv://ka950:k123A%40%21@feedback.p18b8.mongodb.net/?retryWrites=true&w=majority&appName=feedback");
    const users = await UserModel.find({ role: 'teacher' });
    console.log("Users with role teacher:", users);
    
    const teachers = await TeacherModel.find({});
    console.log("\nAll Teacher Profiles:", teachers);
    process.exit(0);
}
check();
