import type { Request, Response } from "express";
import {
  AppointmentConflictError,
  AppointmentNotFoundError,
  InvalidAppointmentTransitionError,
  createDatabaseAppointment,
  listDatabaseAppointments,
  updateDatabaseAppointment,
} from "../services/appointmentService.js";
import { hasDatabaseFacility } from "../services/facilityService.js";
import {
  createAppointmentSchema,
  updateAppointmentSchema,
} from "../validators/appointment.js";

export async function getAppointments(_request: Request, response: Response): Promise<void> {
  response.json({ data: await listDatabaseAppointments() });
}

export async function postAppointment(request: Request, response: Response): Promise<void> {
  const parsed = createAppointmentSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({
      error: "Appointment request is invalid.",
      details: parsed.error.flatten(),
    });
    return;
  }

  try {
    if (!(await hasDatabaseFacility(parsed.data.facilityId))) {
      response.status(400).json({ error: "The selected facility does not exist." });
      return;
    }

    const appointment = await createDatabaseAppointment(parsed.data);
    response.status(201).json({ data: appointment });
  } catch (error) {
    if (error instanceof AppointmentConflictError) {
      response.status(409).json({ error: error.message });
      return;
    }
    console.error("PostgreSQL appointment creation failed:", error);
    response.status(500).json({
      error: "The appointment could not be saved to PostgreSQL.",
    });
  }
}

export async function patchAppointment(request: Request, response: Response): Promise<void> {
  const parsed = updateAppointmentSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({
      error: "Appointment update is invalid.",
      details: parsed.error.flatten(),
    });
    return;
  }

  const appointmentId = Array.isArray(request.params.id)
    ? request.params.id[0]
    : request.params.id;
  try {
    const appointment = await updateDatabaseAppointment(
      appointmentId,
      parsed.data,
    );
    response.json({ data: appointment });
  } catch (error) {
    if (error instanceof AppointmentConflictError) {
      response.status(409).json({ error: error.message });
      return;
    }
    if (error instanceof InvalidAppointmentTransitionError) {
      response.status(409).json({ error: error.message });
      return;
    }
    if (error instanceof AppointmentNotFoundError) {
      response.status(404).json({ error: error.message });
      return;
    }
    console.error("PostgreSQL appointment update failed:", error);
    response.status(500).json({
      error: "The appointment could not be updated in PostgreSQL.",
    });
  }
}
