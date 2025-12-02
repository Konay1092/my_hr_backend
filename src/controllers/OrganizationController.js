const OrganizationService = require('../services/OrganizationService');

const create = async (req, res, next) => {
  try {
    if (req.systemUser.user_type !== 'SYSTEM_ADMIN') return res.status(403).json({ error: 'Only system admin' });
    const { name, description, plan } = req.body;
    const id = await OrganizationService.createOrganizationWithDefaults({ name, description, plan, created_by: req.systemUser.id });
    res.json({ id, name });
  } catch (err) { next(err); }
};

module.exports = { create };
