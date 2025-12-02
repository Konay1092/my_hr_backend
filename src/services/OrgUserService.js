const OrgUserModel = require('../models/OrgUserModel');

const OrgUserService = {
  createOrgUser: async (payload) => {
    return OrgUserModel.create(payload);
  }
};

module.exports = OrgUserService;
