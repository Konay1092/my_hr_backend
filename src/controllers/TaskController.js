const TaskService = require("../services/TaskService");

const create = async (req, res, next) => {
  try {
    const id = await TaskService.create(req.body);
    res.json({ id });
  } catch (err) {
    next(err);
  }
};

const list = async (req, res, next) => {
  try {
    const rows = await TaskService.listByProject(req.params.project_id);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

module.exports = { create, list };
