// const express = require("express");
// const router = express.Router();
// const authenticate = require("../middleware/authenticate");
import { Router } from "express";
import authenticate from "../middleware/authenticate";
const hasPermission = require("../middleware/hasPermission");
const router = Router();
const ProjectController = require("../controllers/ProjectController");

router.post(
  "/",
  authenticate,
  hasPermission({ module: "project_management", action: "create" }),
  ProjectController.create
);

router.get(
  "/organization/:organization_id",
  authenticate,
  hasPermission({ module: "project_management", action: "read" }),
  ProjectController.list
);

module.exports = router;
