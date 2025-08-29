const jwt = require('jsonwebtoken');
const secretKey = 'your_secret_key';

function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization.split(' ')[1]; // Bearer token
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded; // Contains userId and role
    next();
  } catch {
    res.status(401).json({ error: 'Authentication failed' });
  }
}

module.exports = authMiddleware;
