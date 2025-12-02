// const express = require("express");
// const router = express.Router();
// const authenticate = require("../middleware/authenticate");
import { Router } from "express";
import authenticate from "../middleware/authenticate";
const AttendanceController = require("../controllers/AttendanceController");
const router = Router();
const hasPermission = require("../middleware/hasPermission");
const TaskController = require("../controllers/TaskController");

router.post(
  "/",
  authenticate,
  hasPermission({ module: "tasks_management", action: "create" }),
  TaskController.create
);

router.get(
  "/project/:project_id",
  authenticate,
  hasPermission({ module: "tasks_management", action: "read" }),
  TaskController.list
);

module.exports = router;
