const ProjectService = require("../services/ProjectService");

const create = async (req, res, next) => {
  try {
    const id = await ProjectService.create(req.body);
    res.json({ id });
  } catch (err) {
    next(err);
  }
};

const list = async (req, res, next) => {
  try {
    const rows = await ProjectService.listByOrg(req.params.organization_id);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

module.exports = { create, list };
