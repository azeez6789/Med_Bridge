import assert from "node:assert/strict";
import test from "node:test";
import { AppointmentConflictError, createAppointment, listAppointments } from "./appointmentService.js";

test("creates appointments with a requested status and queue token", () => {
  const before = listAppointments().length;
  const appointment = createAppointment({
    patientId: "PT-TEST-1",
    facilityId: "FAC-KAD-01",
    service: "General consultation",
    date: "2030-01-10",
    time: "09:30",
  });

  assert.equal(appointment.status, "Requested");
  assert.match(appointment.token, /^D-\d{3}$/);
  assert.equal(listAppointments().length, before + 1);
});

test("rejects overlapping active appointment slots", () => {
  const input = {
    patientId: "PT-TEST-2",
    facilityId: "FAC-MAL-01",
    service: "Follow-up",
    date: "2030-02-11",
    time: "10:15",
  };

  createAppointment(input);
  assert.throws(
    () => createAppointment(input),
    (error: unknown) =>
      error instanceof AppointmentConflictError &&
      /already has an appointment request/i.test(error.message),
  );
});
