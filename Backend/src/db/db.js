const mongoose = require("mongoose");

function connectDb() {
  return mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("Connected to MongoDB..."))
    .catch((err) => {
      console.error("Could not connect to MongoDB...", err);
      process.exit(1);
    });
}


module.exports = connectDb;
