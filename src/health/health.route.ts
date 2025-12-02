import { Router } from "express";
import HealthController from "../health/HealthController";

const router = Router();

// Kubernetes-style checks
router.get("/healthz", HealthController.liveness); 
router.get("/readyz", HealthController.readiness);

// Full system health report
router.get("/", HealthController.full);

export default router;
