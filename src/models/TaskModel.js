const pool = require("../config/db");

const TaskModel = {
  create: async (data) => {
    const {
      project_id,
      title,
      description,
      status,
      priority,
      due_date,
      assignee_ids,
    } = data;

    const [res] = await pool.query(
      `INSERT INTO tasks 
      (project_id, title, description, status, priority, due_date, assignee_ids)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        project_id,
        title,
        description,
        status || "TODO",
        priority || "MEDIUM",
        due_date || null,
        JSON.stringify(assignee_ids || []),
      ]
    );
    return res.insertId;
  },

  listByProject: async (project_id) => {
    const [rows] = await pool.query(
      `SELECT * FROM tasks WHERE project_id = ? ORDER BY created_at DESC`,
      [project_id]
    );
    return rows;
  },
};

module.exports = TaskModel;
