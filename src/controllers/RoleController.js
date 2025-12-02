const RoleService = require('../services/RoleService');

const createOrgRole = async (req, res, next) => {
  try {
    const orgId = req.params.organization_id;
    const { name, description, permission_ids } = req.body;
    const id = await RoleService.createOrgRole(orgId, name, description, permission_ids || []);
    res.json({ id });
  } catch (err) { next(err); }
};

module.exports = { createOrgRole };
