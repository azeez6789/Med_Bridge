export type AppointmentStatus =
  | "Requested"
  | "Confirmed"
  | "Checked-in"
  | "Completed"
  | "Cancelled"
  | "No-show";

export interface ApiError {
  error: string;
  details?: unknown;
}

export interface FacilitySummary {
  id: string;
  name: string;
  type: string;
  region: string;
  services: string[];
  availability: string;
}

export interface AppointmentSummary {
  id: string;
  patientId: string;
  facilityId: string;
  service: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  token: string;
}
