const jwt = require('jsonwebtoken');
const User = require('../models/user');

const isAuthenticated = async (req, res, next) => {
    const token = req.cookies && req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Unauthorized',
            error: error.message
        });
    }
};

const allowRoles = (roles) => {
    return async (req, res, next) => {
        try {
            const userId = req.userId;

            const foundUser = await User.findById(userId).select('-password');

            if (!foundUser) {
                return res.status(404).json({ message: 'User not found' });
            }

            if (!roles.includes(foundUser.role)) {
                return res.status(403).json({ message: 'Forbidden' });
            }

            req.user = foundUser;
            next();
        } catch (error) {
            return res.status(500).json({
                message: 'Error checking role',
                error: error.message
            });
        }
    };
};

module.exports = {
    isAuthenticated,
    allowRoles
};