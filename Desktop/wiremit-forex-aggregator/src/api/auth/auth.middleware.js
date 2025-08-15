const jwt = require('jsonwebtoken');
const secrets = require('../../config/secrets');

exports.protect = (req, res, next) => {
    let token; 
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    
    if (!token) {
        return res.status(401).json({ error: 'Not authorized, no token' });
    } 
    
    try {
        const decoded = jwt.verify(token, secrets.jwtSecret);
        req.user = decoded.id; // attach the user id to the request 
        next();
    } catch (err) {
        console.error('Token verification error:', err);
        res.status(401).json({ error: 'Not authorized, token failed' });
    }
};