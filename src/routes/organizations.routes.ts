import { Router } from "express";
import OrganizationController from "../controllers/OrganizationController";
import authenticate from "../middleware/authenticate";

const router = Router();

router.post('/', authenticate, OrganizationController.create);

module.exports = router;
