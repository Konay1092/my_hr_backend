const pool = require('../config/db');

const OrganizationModel = {
  create: async ({ name, description, plan, created_by }) => {
    const [res] = await pool.query('INSERT INTO organizations (name, description, plan, created_by) VALUES (?, ?, ?, ?)', [name, description, plan, created_by]);
    return res.insertId;
  },
  findById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM organizations WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = OrganizationModel;
