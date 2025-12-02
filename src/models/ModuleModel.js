const pool = require('../config/db');

const ModuleModel = {
  all: async () => {
    const [rows] = await pool.query('SELECT * FROM modules');
    return rows;
  },
  findByName: async (name) => {
    const [rows] = await pool.query('SELECT * FROM modules WHERE name = ?', [name]);
    return rows[0];
  },
  create: async (name, description) => {
    const [res] = await pool.query('INSERT INTO modules (name, description) VALUES (?, ?)', [name, description]);
    return res.insertId;
  }
};

module.exports = ModuleModel;
