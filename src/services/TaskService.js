const TaskModel = require("../models/TaskModel");

const TaskService = {
  create: async (payload) => {
    return await TaskModel.create(payload);
  },
  listByProject: async (project_id) => {
    return await TaskModel.listByProject(project_id);
  },
};

module.exports = TaskService;
