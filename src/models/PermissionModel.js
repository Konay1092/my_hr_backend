const pool = require('../config/db');

const PermissionModel = {
  findByModuleAndAction: async (module_id, action) => {
    const [rows] = await pool.query('SELECT * FROM permissions WHERE module_id = ? AND action = ?', [module_id, action]);
    return rows[0];
  },
  allByModule: async (module_id) => {
    const [rows] = await pool.query('SELECT * FROM permissions WHERE module_id = ?', [module_id]);
    return rows;
  }
};

module.exports = PermissionModel;
