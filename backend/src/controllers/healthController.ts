import type { Request, Response } from "express";
import { checkDatabase } from "../config/database.js";

export async function getHealth(_request: Request, response: Response): Promise<void> {
  try {
    await checkDatabase();
    response.json({
      status: "ok",
      service: "medbridge-api",
      mode: "postgresql",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("PostgreSQL health check failed:", error);
    response.status(503).json({
      status: "unavailable",
      service: "medbridge-api",
      mode: "postgresql",
      database: "disconnected",
      timestamp: new Date().toISOString(),
    });
  }
}
