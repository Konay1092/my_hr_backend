const pool = require("../config/db");

const AttendanceModel = {
  create: async (data) => {
    const {
      user_id,
      organization_id,
      date,
      check_in_time,
      check_out_time,
      status,
      photo_url,
      location,
    } = data;

    const [res] = await pool.query(
      `INSERT INTO attendance 
       (user_id, organization_id, date, check_in_time, check_out_time, status, photo_url, location)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        organization_id,
        date,
        check_in_time,
        check_out_time,
        status || "PRESENT",
        photo_url || null,
        location || null,
      ]
    );

    return res.insertId;
  },

  listByUser: async (user_id) => {
    const [rows] = await pool.query(
      `SELECT * FROM attendance WHERE user_id = ? ORDER BY date DESC`,
      [user_id]
    );
    return rows;
  },

  listByOrg: async (organization_id) => {
    const [rows] = await pool.query(
      `SELECT a.*, u.username 
       FROM attendance a 
       LEFT JOIN organization_users u ON u.id = a.user_id 
       WHERE a.organization_id = ?
       ORDER BY a.date DESC`,
      [organization_id]
    );
    return rows;
  },
};

module.exports = AttendanceModel;
