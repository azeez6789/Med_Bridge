import type { Request, Response } from "express";
import { listDatabaseFacilities } from "../services/facilityService.js";

export async function getFacilities(request: Request, response: Response): Promise<void> {
  const query = typeof request.query.q === "string" ? request.query.q : "";
  response.json({ data: await listDatabaseFacilities(query) });
}
