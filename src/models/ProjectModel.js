const pool = require("../config/db");

const ProjectModel = {
  create: async (data) => {
    const {
      organization_id,
      title,
      description,
      department,
      assigned_to,
      author_id,
      team_ids,
      status,
      progress,
      deadline,
      tags,
    } = data;

    const [res] = await pool.query(
      `INSERT INTO projects 
      (organization_id, title, description, department, assigned_to, author_id, team_ids, status, progress, deadline, tags) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        organization_id,
        title,
        description,
        department,
        assigned_to,
        author_id,
        JSON.stringify(team_ids || []),
        status || "ACTIVE",
        progress || 0,
        deadline || null,
        JSON.stringify(tags || []),
      ]
    );
    return res.insertId;
  },

  listByOrg: async (organization_id) => {
    const [rows] = await pool.query(
      `SELECT p.*, au.username AS author_name, u.username AS assigned_to_name
       FROM projects p
       LEFT JOIN organization_users au ON au.id = p.author_id
       LEFT JOIN organization_users u ON u.id = p.assigned_to
       WHERE p.organization_id = ?
       ORDER BY p.created_at DESC`,
      [organization_id]
    );
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [
      id,
    ]);
    return rows[0];
  },
};

module.exports = ProjectModel;
