const AttendanceService = require("../services/AttendanceService");

const create = async (req, res, next) => {
  try {
    const id = await AttendanceService.create(req.body);
    res.json({ id });
  } catch (err) {
    next(err);
  }
};

const listByUser = async (req, res, next) => {
  try {
    const rows = await AttendanceService.listByUser(req.params.user_id);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

const listByOrg = async (req, res, next) => {
  try {
    const rows = await AttendanceService.listByOrg(req.params.organization_id);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

module.exports = { create, listByUser, listByOrg };
