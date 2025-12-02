const AttendanceModel = require("../models/AttendanceModel");

const AttendanceService = {
  create: async (payload) => {
    return await AttendanceModel.create(payload);
  },
  listByUser: async (user_id) => {
    return await AttendanceModel.listByUser(user_id);
  },
  listByOrg: async (organization_id) => {
    return await AttendanceModel.listByOrg(organization_id);
  },
};

module.exports = AttendanceService;
