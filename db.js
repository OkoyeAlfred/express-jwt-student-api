const mongoose = require("mongoose");
require("dotenv").config();

const MONGO_DB_URL = process.env.MONGO_DB_URL;

async function ConnectToMongoDB() {
    try {
        await mongoose.connect(MONGO_DB_URL);
        console.log("Connected to MongoDB successfully");
    } catch (err) {
        console.log("An error occurred:", err.message);
        throw err;
    }
}

module.exports = ConnectToMongoDB;
