const mongoose = require('mongoose');

// Defines the structure for user documents in the database
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true, // No two users can share the same email
        lowercase: true, // Always store email in lowercase
        trim: true // Remove leading/trailing whitespace
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    createdAt: {
        type: Date,
        default: Date.now // Automatically set the creation date
    }
});

// Create the model from the schema and export it
module.exports = mongoose.model('User', userSchema);