const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

module.exports = (req, res, next) => {
    const authHeader = req.header('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No Token Authorization denied' });
    }

    const token = authHeader.split(' ')[1]; // extract token from "Bearer <token>"

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user; // assuming your payload is: { user: { id: ... } }
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Token is not Valid' });
    }
};
