// const express = require("express");
// const router = express.Router();
// const authenticate = require("../middleware/authenticate");

import { Router } from "express";
import authenticate from "../middleware/authenticate";
const hasPermission = require("../middleware/hasPermission");
const AttendanceController = require("../controllers/AttendanceController");
const router = Router();
router.post(
  "/",
  authenticate,
  hasPermission({ module: "attendance", action: "create" }),
  AttendanceController.create
);

router.get(
  "/user/:user_id",
  authenticate,
  hasPermission({ module: "attendance", action: "read" }),
  AttendanceController.listByUser
);

router.get(
  "/organization/:organization_id",
  authenticate,
  hasPermission({ module: "attendance", action: "read" }),
  AttendanceController.listByOrg
);

module.exports = router;
