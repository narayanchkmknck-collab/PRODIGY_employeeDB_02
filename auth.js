const router = require('express').Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. Import the middleware "Security Guard"
const verify = require('../middleware/verifyToken');

// --- REGISTER ROUTE ---
router.post('/register', async (req, res) => {
    try {
        // Check if user exists
        const userExist = await User.findOne({ username: req.body.username });
        if (userExist) return res.status(400).send('Username already taken');

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        const user = new User({
            username: req.body.username,
            password: hashedPassword
        });

        await user.save();
        res.send({ message: "Registered Successfully!" });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// --- LOGIN ROUTE ---
router.post('/login', async (req, res) => {
    try {
        // Check if user exists
        const user = await User.findOne({ username: req.body.username });
        if (!user) return res.status(400).send('Username not found');

        // Check password
        const validPass = await bcrypt.compare(req.body.password, user.password);
        if (!validPass) return res.status(400).send('Invalid password');

        // Create and assign token
        const token = jwt.sign({ _id: user._id }, process.env.TOKEN_SECRET);
        res.header('auth-token', token).send(token);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// --- PROTECTED ROUTE (The one giving you the 404) ---
router.get('/posts', verify, (req, res) => {
    res.json({
        title: "Access Granted!",
        message: "You can see this because you have a valid token."
    });
});

module.exports = router;