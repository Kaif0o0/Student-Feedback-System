const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/clg-users';

async function fixIndex() {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(MONGO_URL);
        console.log("Connected.");

        const collection = mongoose.connection.collection('teachers');
        
        // console.log("Attempting to drop 'email_1' index...");
        try {
            await collection.dropIndex('email_1');
            // console.log("SUCCESS: Index 'email_1' dropped successfully.");
        } catch (err) {
            if (err.code === 27) {
                // console.log("Index 'email_1' not found. It might have already been dropped.");
            } else {
                console.error("Error dropping index:", err.message);
            }
        }

        // console.log("Done.");
        process.exit(0);
    } catch (error) {
        // console.error("Script failed:", error);
        process.exit(1);
    }
}

fixIndex();
