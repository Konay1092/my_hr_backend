import { Router } from "express";
const PREFIX_ROUTE = "/api/v1";
import AuthRoutes from "./Auth/auth.route";
import HealthRoutes from "../health/health.route";

const router = Router();
router.get("/", (req, res) => {
  res.json({ status: "running" });
});

router.use(`${PREFIX_ROUTE}/auth`, AuthRoutes);


router.use(`${PREFIX_ROUTE}/health`, HealthRoutes);


export default router;
