import { randomUUID } from "node:crypto";
import type { Appointment } from "../types/index.js";
import type { CreateAppointmentInput } from "../validators/appointment.js";
import { database } from "../config/database.js";

const appointments: Appointment[] = [];

export class AppointmentConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppointmentConflictError";
  }
}

export class AppointmentNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppointmentNotFoundError";
  }
}

export class InvalidAppointmentTransitionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidAppointmentTransitionError";
  }
}

export function listAppointments(): Appointment[] {
  return [...appointments].sort((a, b) =>
    `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
  );
}

export function createAppointment(input: CreateAppointmentInput): Appointment {
  const overlapping = appointments.some(
    (appointment) =>
      appointment.facilityId === input.facilityId &&
      appointment.date === input.date &&
      appointment.time === input.time &&
      !["Cancelled", "No-show"].includes(appointment.status),
  );
  if (overlapping) {
    throw new AppointmentConflictError(
      "That facility and time already has an appointment request.",
    );
  }

  const appointment: Appointment = {
    id: `APT-${randomUUID()}`,
    ...input,
    status: "Requested",
    token: `D-${String(appointments.length + 1).padStart(3, "0")}`,
    createdAt: new Date().toISOString(),
  };
  appointments.push(appointment);
  return appointment;
}

export async function listDatabaseAppointments(): Promise<Appointment[]> {
  const result = await database.query(
    `SELECT a.id, p.public_reference AS patient_id, p.display_name AS patient_name,
            f.code AS facility_id, f.name AS facility_name, a.service,
            to_char(a.scheduled_at AT TIME ZONE 'Asia/Colombo', 'YYYY-MM-DD') AS date,
            to_char(a.scheduled_at AT TIME ZONE 'Asia/Colombo', 'HH24:MI') AS time,
            a.status, a.queue_token, a.created_at
     FROM appointments a
     JOIN patients p ON p.id = a.patient_id
     JOIN facilities f ON f.id = a.facility_id
     ORDER BY a.scheduled_at`,
  );

  const statusMap: Record<string, Appointment["status"]> = {
    requested: "Requested",
    confirmed: "Confirmed",
    checked_in: "Checked-in",
    completed: "Completed",
    cancelled: "Cancelled",
    no_show: "No-show",
  };

  return result.rows.map((row) => ({
    id: row.id,
    patientId: row.patient_id,
    patientName: row.patient_name,
    facilityId: row.facility_id,
    facilityName: row.facility_name,
    service: row.service,
    date: row.date,
    time: row.time,
    status: statusMap[row.status] ?? "Requested",
    token: row.queue_token,
    createdAt: new Date(row.created_at).toISOString(),
  }));
}

export async function createDatabaseAppointment(
  input: CreateAppointmentInput,
): Promise<Appointment> {
  const client = await database.connect();
  try {
    await client.query("BEGIN");

    const facility = await client.query(
      "SELECT id FROM facilities WHERE (code = $1 OR id::text = $1) AND is_active = TRUE",
      [input.facilityId],
    );
    if (facility.rowCount !== 1) {
      throw new Error("The selected facility does not exist.");
    }

    const patient = await client.query(
      `INSERT INTO patients (public_reference, display_name)
       VALUES ($1, $2)
       ON CONFLICT (public_reference) DO NOTHING
       RETURNING id, display_name`,
      [input.patientId, input.patientName || `Synthetic patient ${input.patientId}`],
    );
    const patientRecord = patient.rows[0] ?? (
      await client.query(
        "SELECT id, display_name FROM patients WHERE public_reference = $1",
        [input.patientId],
      )
    ).rows[0];
    const patientId = patientRecord.id;

    const tokenResult = await client.query(
      "SELECT 'D-' || lpad(nextval('appointment_queue_token_seq')::text, 3, '0') AS token",
    );
    const token = tokenResult.rows[0].token;

    const result = await client.query(
      `INSERT INTO appointments
         (patient_id, facility_id, service, scheduled_at, queue_token, status)
       VALUES ($1, $2, $3, ($4::date + $5::time) AT TIME ZONE 'Asia/Colombo', $6, 'requested')
       RETURNING id, scheduled_at, queue_token, created_at`,
      [
        patientId,
        facility.rows[0].id,
        input.service,
        input.date,
        input.time,
        token,
      ],
    );
    await client.query(
      `INSERT INTO audit_events
         (actor_reference, action, target_type, target_reference)
       VALUES ($1, $2, 'appointment', $3)`,
      ["demo-ui", "Created appointment", result.rows[0].id],
    );

    await client.query("COMMIT");
    const row = result.rows[0];
    return {
      id: row.id,
      patientId: input.patientId,
      patientName: patientRecord.display_name,
      facilityId: input.facilityId,
      service: input.service,
      date: input.date,
      time: input.time,
      status: "Requested",
      token: row.queue_token,
      createdAt: new Date(row.created_at).toISOString(),
    };
  } catch (error) {
    await client.query("ROLLBACK");
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new AppointmentConflictError(
        "That facility and time already has an appointment request.",
      );
    }
    throw error;
  } finally {
    client.release();
  }
}

export async function updateDatabaseAppointment(
  id: string,
  input: import("../validators/appointment.js").UpdateAppointmentInput,
): Promise<Appointment> {
  const client = await database.connect();
  try {
    await client.query("BEGIN");
    const current = await client.query(
      "SELECT status FROM appointments WHERE id = $1 FOR UPDATE",
      [id],
    );
    if (current.rowCount !== 1) {
      throw new AppointmentNotFoundError("Appointment was not found.");
    }

    const status = current.rows[0].status as string;
    if (input.date && ["completed", "cancelled", "no_show"].includes(status)) {
      throw new InvalidAppointmentTransitionError(
        "A completed or cancelled appointment cannot be rescheduled.",
      );
    }

    const statusToDatabase = {
      Requested: "requested",
      Confirmed: "confirmed",
      "Checked-in": "checked_in",
      Completed: "completed",
      Cancelled: "cancelled",
      "No-show": "no_show",
    } as const;
    if (input.status) {
      const transitions: Record<string, string[]> = {
        requested: ["confirmed", "cancelled"],
        confirmed: ["checked_in", "cancelled", "no_show"],
        checked_in: ["completed"],
      };
      const next = statusToDatabase[input.status];
      if (!transitions[status]?.includes(next)) {
        throw new InvalidAppointmentTransitionError(
          `Appointment cannot move from ${status} to ${next}.`,
        );
      }
      if (next === "cancelled" && !input.cancellationReason) {
        throw new InvalidAppointmentTransitionError(
          "A cancellation reason is required.",
        );
      }
    }

    await client.query(
      `UPDATE appointments
       SET status = COALESCE($2, status),
           scheduled_at = CASE
             WHEN $3::date IS NOT NULL
               THEN ($3::date + $4::time) AT TIME ZONE 'Asia/Colombo'
             ELSE scheduled_at
           END,
           cancellation_reason = COALESCE($5, cancellation_reason)
       WHERE id = $1`,
      [
        id,
        input.status ? statusToDatabase[input.status] : null,
        input.date ?? null,
        input.time ?? null,
        input.cancellationReason ?? null,
      ],
    );
    const action = input.date
      ? `Rescheduled appointment to ${input.date} ${input.time}${input.reason ? ` · ${input.reason}` : ""}`
      : `Changed appointment status to ${input.status}`;
    await client.query(
      `INSERT INTO audit_events
         (actor_reference, action, target_type, target_reference)
       VALUES ($1, $2, 'appointment', $3)`,
      ["demo-ui", action, id],
    );
    const appointment = await client.query(
      `SELECT a.id, p.public_reference AS patient_id, p.display_name AS patient_name,
              f.code AS facility_id, f.name AS facility_name, a.service,
              to_char(a.scheduled_at AT TIME ZONE 'Asia/Colombo', 'YYYY-MM-DD') AS date,
              to_char(a.scheduled_at AT TIME ZONE 'Asia/Colombo', 'HH24:MI') AS time,
              a.status, a.queue_token, a.created_at
       FROM appointments a
       JOIN patients p ON p.id = a.patient_id
       JOIN facilities f ON f.id = a.facility_id
       WHERE a.id = $1`,
      [id],
    );
    await client.query("COMMIT");

    const row = appointment.rows[0];
    const statusMap: Record<string, Appointment["status"]> = {
      requested: "Requested",
      confirmed: "Confirmed",
      checked_in: "Checked-in",
      completed: "Completed",
      cancelled: "Cancelled",
      no_show: "No-show",
    };
    return {
      id: row.id,
      patientId: row.patient_id,
      patientName: row.patient_name,
      facilityId: row.facility_id,
      facilityName: row.facility_name,
      service: row.service,
      date: row.date,
      time: row.time,
      status: statusMap[row.status] ?? "Requested",
      token: row.queue_token,
      createdAt: new Date(row.created_at).toISOString(),
    };
  } catch (error) {
    await client.query("ROLLBACK");
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new AppointmentConflictError(
        "That facility and time already has an appointment request.",
      );
    }
    throw error;
  } finally {
    client.release();
  }
}
