const pool = require('../config/db');

const OrgRoleModel = {
  create: async (organization_id, name, description) => {
    const [res] = await pool.query('INSERT INTO organization_roles (organization_id, name, description) VALUES (?, ?, ?)', [organization_id, name, description || null]);
    return res.insertId;
  },
  findByName: async (organization_id, name) => {
    const [rows] = await pool.query('SELECT * FROM organization_roles WHERE organization_id = ? AND name = ?', [organization_id, name]);
    return rows[0];
  }
};

module.exports = OrgRoleModel;
