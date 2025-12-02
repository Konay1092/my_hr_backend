import { Request, Response } from "express";
import { checkDatabase, getSystemStats, getAppInfo } from "../health/health.service";

export default {
  liveness: (_req: Request, res: Response) => {
    res.status(200).json({
      status: "alive",
      timestamp: new Date().toISOString(),
    });
  },

  readiness: async (_req: Request, res: Response) => {
    const db = await checkDatabase();

    const healthy = db.status === "up";

    res.status(healthy ? 200 : 503).json({
      status: healthy ? "ready" : "not_ready",
      database: db,
      timestamp: new Date().toISOString(),
    });
  },

  full: async (_req: Request, res: Response) => {
    const db = await checkDatabase();

    res.status(200).json({
      status: db.status === "up" ? "healthy" : "unhealthy",
      app: getAppInfo(),
      database: db,
      system: getSystemStats(),
    });
  },
};
