const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // 1. Get token from the 'auth-token' header
    const token = req.header('auth-token'); 
    
    // 2. If it's missing, block with 401
    if (!token) return res.status(401).send('Access Denied: No token provided');

    try {
        // 3. Verify it using your .env secret
        const verified = jwt.verify(token, process.env.TOKEN_SECRET);
        req.user = verified;
        next(); // This moves to the Employee route logic
    } catch (err) {
        res.status(400).send('Invalid Token');
    }
}