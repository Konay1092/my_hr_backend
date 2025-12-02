const OrgRoleModel = require('../models/OrgRoleModel');
const pool = require('../config/db');

const RoleService = {
  createOrgRole: async (organization_id, name, description, permission_ids = []) => {
    const roleId = await OrgRoleModel.create(organization_id, name, description);
    for (const pid of permission_ids) {
      await pool.query('INSERT IGNORE INTO organization_role_permissions (role_id, permission_id) VALUES (?, ?)', [roleId, pid]);
    }
    return roleId;
  }
};

module.exports = RoleService;
