const Teacher = require('../models/teacher.model');

const teachersData = [
    { name: "Dr. Alan Turing", subject: "Analysis of Algorithms", teacherCode: "T-101" },
    { name: "Prof. Ada Lovelace", subject: "Database Management", teacherCode: "T-102" },
    { name: "Mr. Charles Babbage", subject: "Computer Networks", teacherCode: "T-103" },
    { name: "Dr. Grace Hopper", subject: "Operating Systems", teacherCode: "T-104" },
    { name: "Prof. John McCarthy", subject: "Artificial Intelligence", teacherCode: "T-105" }
];

const seedTeachers = async () => {
    try {
        const count = await Teacher.countDocuments();
        if (count === 0) {
            await Teacher.insertMany(teachersData);
            console.log("Teacher data seeded successfully!");
        } else {
            console.log("Teachers already exist, skipping seed.");
        }
    } catch (error) {
        console.error("Error seeding teachers:", error);
    }
};

module.exports = seedTeachers;
