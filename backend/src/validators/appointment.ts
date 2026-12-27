import { z } from "zod";

export const createAppointmentSchema = z.object({
  patientId: z.string().trim().min(1).max(80),
  patientName: z.string().trim().min(1).max(120).optional(),
  facilityId: z.string().trim().min(1).max(80),
  service: z.string().trim().min(2).max(120),
  date: z.string().date(),
  time: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const updateAppointmentSchema = z
  .object({
    status: z.enum(["Requested", "Confirmed", "Checked-in", "Completed", "Cancelled", "No-show"]).optional(),
    date: z.string().date().optional(),
    time: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/).optional(),
    cancellationReason: z.string().trim().min(1).max(500).optional(),
    reason: z.string().trim().min(1).max(500).optional(),
  })
  .refine((value) => Boolean(value.status || (value.date && value.time)), {
    message: "Provide a status or both a new date and time.",
  })
  .refine((value) => Boolean(value.date) === Boolean(value.time), {
    message: "A reschedule must include both date and time.",
  });

export type UpdateAppointmentInput = z.infer<typeof updateAppointmentSchema>;
