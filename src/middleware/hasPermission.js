const pool = require('../config/db');

module.exports = (opts) => {
  return async (req, res, next) => {
    try {
      const moduleName = opts.module;
      const action = opts.action;
      const systemUser = req.systemUser || null;

      if (systemUser && systemUser.user_type === 'SYSTEM_ADMIN') return next();

      // orgId from params/body/query
      let orgId = req.params.organization_id || req.body.organization_id || req.query.organization_id;
      if (!orgId) return res.status(400).json({ error: 'Organization id is required' });

      // find module id
      const [mrows] = await pool.query('SELECT id FROM modules WHERE name = ?', [moduleName]);
      if (!mrows.length) return res.status(400).json({ error: 'Unknown module' });
      const moduleId = mrows[0].id;

      const [prows] = await pool.query('SELECT id FROM permissions WHERE module_id = ? AND action = ?', [moduleId, action]);
      if (!prows.length) return res.status(400).json({ error: 'Unknown permission' });
      const permissionId = prows[0].id;

      // determine org user id
      let orgUserId = req.body.organization_user_id || req.params.organization_user_id || req.query.organization_user_id;
      if (!orgUserId && systemUser) {
        const [link] = await pool.query('SELECT id FROM organization_users WHERE system_user_id = ? AND organization_id = ?', [systemUser.id, orgId]);
        if (link.length) orgUserId = link[0].id;
      }
      if (!orgUserId) return res.status(403).json({ error: 'Organization user context required' });

      const [roles] = await pool.query('SELECT role_id FROM organization_user_roles WHERE user_id = ?', [orgUserId]);
      if (!roles.length) return res.status(403).json({ error: 'No roles assigned' });
      const roleIds = roles.map(r => r.role_id);

      const [check] = await pool.query('SELECT 1 FROM organization_role_permissions WHERE role_id IN (?) AND permission_id = ? LIMIT 1', [roleIds, permissionId]);
      if (check.length) return next();

      return res.status(403).json({ error: 'Permission denied' });
    } catch (err) {
      next(err);
    }
  };
};
