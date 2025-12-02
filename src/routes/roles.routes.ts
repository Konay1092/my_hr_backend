import { Router } from "express";
import authenticate from "../middleware/authenticate";
const router = Router();
const RoleController = require('../controllers/RoleController');

router.post('/organization/:organization_id/roles', authenticate, RoleController.createOrgRole);

module.exports = router;
