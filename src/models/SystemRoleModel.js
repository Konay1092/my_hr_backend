const pool = require('../config/db');

const SystemRoleModel = {
  findByName: async (name) => {
    const [rows] = await pool.query('SELECT * FROM system_roles WHERE name = ?', [name]);
    return rows[0];
  },
  all: async () => {
    const [rows] = await pool.query('SELECT * FROM system_roles');
    return rows;
  }
};

module.exports = SystemRoleModel;
