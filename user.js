const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, min: 3 },
    password: { type: String, required: true, min: 6 },
    role: { type: String, default: 'user' } // Optional: for Role-Based Access
});

module.exports = mongoose.model('User', userSchema);
