const OrganizationModel = require('../models/OrganizationModel');
const pool = require('../config/db');

const OrganizationService = {
  createOrganizationWithDefaults: async ({ name, description, plan, created_by }) => {
    const orgId = await OrganizationModel.create({ name, description, plan, created_by });
    // assign allowed modules based on plan
    const planMap = {
      free: ['employee_management','attendance'],
      pro: ['employee_management','project_management','tasks_management','attendance','payroll','announce','wallet','reporting'],
      enterprise: ['employee_management','project_management','tasks_management','attendance','payroll','announce','wallet','reporting','plan','users']
    };
    const modules = planMap[plan] || planMap['free'];
    await pool.query('DELETE FROM organization_allowed_modules WHERE organization_id = ?', [orgId]);
    for (const mname of modules) {
      const [mrows] = await pool.query('SELECT id FROM modules WHERE name = ?', [mname]);
      if (mrows.length) {
        await pool.query('INSERT IGNORE INTO organization_allowed_modules (organization_id, module_id) VALUES (?, ?)', [orgId, mrows[0].id]);
      }
    }
    return orgId;
  }
};

module.exports = OrganizationService;
