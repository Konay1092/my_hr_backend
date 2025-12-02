const pool = require('../config/db');

const OrgUserModel = {
  create: async ({ organization_id, system_user_id, username, email, phone }) => {
    const [res] = await pool.query('INSERT INTO organization_users (organization_id, system_user_id, username, email, phone, join_date) VALUES (?, ?, ?, ?, ?, CURDATE())', [organization_id, system_user_id || null, username, email || null, phone || null]);
    return res.insertId;
  },
  findById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM organization_users WHERE id = ?', [id]);
    return rows[0];
  },
  findBySystemUserAndOrg: async (system_user_id, organization_id) => {
    const [rows] = await pool.query('SELECT * FROM organization_users WHERE system_user_id = ? AND organization_id = ?', [system_user_id, organization_id]);
    return rows[0];
  }
};

module.exports = OrgUserModel;
