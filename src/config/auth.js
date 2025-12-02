const jwt = require('jsonwebtoken');
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET || 'change_this';

const sign = (payload, opts = {}) => {
  return jwt.sign(payload, JWT_SECRET, Object.assign({ expiresIn: '7d' }, opts));
};

const verify = (token) => {
  try { return jwt.verify(token, JWT_SECRET); } catch (e) { return null; }
};

module.exports = { sign, verify };
