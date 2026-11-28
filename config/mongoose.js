// Load environment variables from the .env file.
require('dotenv').config();

// Import Mongoose to connect the application to MongoDB.
const mongoose = require('mongoose');

module.exports = function() {
// Connect to MongoDB using the connection string stored in the environment variables.
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((error) => {
            console.log('MongoDB connection error:', error);
        });

};