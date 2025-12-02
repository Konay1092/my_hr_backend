const ModuleModel = require('../models/ModuleModel');
const PermissionModel = require('../models/PermissionModel');

const ModuleService = {
  listModules: async () => {
    return ModuleModel.all();
  },
  createModule: async (name, description) => {
    return ModuleModel.create(name, description);
  }
};

module.exports = ModuleService;
