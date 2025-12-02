const OrgUserService = require('../services/OrgUserService');

const create = async (req, res, next) => {
  try {
    const payload = req.body;
    const id = await OrgUserService.createOrgUser(payload);
    res.json({ id });
  } catch (err) { next(err); }
};

module.exports = { create };
