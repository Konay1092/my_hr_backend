const ProjectModel = require("../models/ProjectModel");

const ProjectService = {
  create: async (payload) => {
    return await ProjectModel.create(payload);
  },
  listByOrg: async (organization_id) => {
    return await ProjectModel.listByOrg(organization_id);
  },
};

module.exports = ProjectService;
