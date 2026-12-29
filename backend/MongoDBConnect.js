const mongoose = require("mongoose");

const MONG_URI = process.env.MONG_URI || "mongodb://127.0.0.1:27017/BooksData";

async function connectDB() {
  try {
    await mongoose.connect(MONG_URI);
    console.log("MongoDB connection successful.");
    console.log(`Mongoose version: ${mongoose.version}`);
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
}

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected.");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB error:", error.message);
});

module.exports = connectDB;
