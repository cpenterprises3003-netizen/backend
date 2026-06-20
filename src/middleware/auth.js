const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');
        if (!req.user) return res.status(401).json({ message: 'User not found' });
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
}

function verifyAdmin(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' });
    }
    next();
}

function verifyVendor(req, res, next) {
    if (req.user.role !== 'vendor') {
        return res.status(403).json({ message: 'Forbidden' });
    }
    next();
}

function verifyAdminOrVendor(req, res, next) {
    if (!['admin', 'vendor'].includes(req.user.role)) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    next();
}

module.exports = { verifyToken, verifyAdmin, verifyVendor, verifyAdminOrVendor };
