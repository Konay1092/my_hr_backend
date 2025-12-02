import prisma from "../config/prismaClient";
import os from "os";
const formatBytes = (bytes: number) => {
  return (bytes / 1024 / 1024 / 1024).toFixed(2) + " GB";
};

export const checkDatabase = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: "up" };
  } catch (err) {
    return { status: "down", error: err };
  }
};


export const getSystemStats = () => {
  const mem = process.memoryUsage();
  const totalMem = os.totalmem();
  const freeMem = os.freemem();

  return {
    status: "OK",
    message: "System running normally",
    timestamp: new Date().toISOString(),

    uptime: {
      seconds: process.uptime(),
      formatted: `${Math.floor(process.uptime() / 60)} mins`,
    },

    platform: os.platform(),
    nodeVersion: process.version,

    cpu: {
      cores: os.cpus().length,
      loadAverage: {
        "1min": os.loadavg()[0].toFixed(2),
        "5min": os.loadavg()[1].toFixed(2),
        "15min": os.loadavg()[2].toFixed(2),
      },
    },

    memory: {
      total: formatBytes(totalMem),
      free: formatBytes(freeMem),
      used: formatBytes(totalMem - freeMem),
      heapUsed: (mem.heapUsed / 1024 / 1024).toFixed(2) + " MB",
      heapTotal: (mem.heapTotal / 1024 / 1024).toFixed(2) + " MB",
    },
  };
};

export const getAppInfo = () => ({
  name: "MyHR Backend",
  version: "1.0.0",
  environment: process.env.NODE_ENV || "development",
  timestamp: new Date().toISOString(),
});
