const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'secretkey';

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access denied' });

    const decoded = jwt.verify(token, secret);
    req.user = decoded; // has userId, role etc.
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};
