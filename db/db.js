
const mongoose = require("mongoose");

const db = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/myapp");
        console.log("Connected to MongoDB successfully!");
    } catch (error) {
        console.log("MongoDB connection error:", error.message);
    }
};

module.exports = db;
