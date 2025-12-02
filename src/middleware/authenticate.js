const jwt = require('../config/auth');
const pool = require('../config/db');

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });
    const token = authHeader.replace('Bearer ', '');
    const payload = jwt.verify(token);
    if (!payload) return res.status(401).json({ error: 'Invalid token' });
    const [rows] = await pool.query('SELECT id, name, email, user_type FROM system_users WHERE id = ?', [payload.id]);
    if (!rows.length) return res.status(401).json({ error: 'User not found' });
    req.systemUser = rows[0];
    next();
  } catch (err) {
    next(err);
  }
};
