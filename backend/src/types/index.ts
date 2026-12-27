export type AppointmentStatus =
  | "Requested"
  | "Confirmed"
  | "Checked-in"
  | "Completed"
  | "Cancelled"
  | "No-show";

export interface Facility {
  id: string;
  name: string;
  type: string;
  region: string;
  services: string[];
  availability: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName?: string;
  facilityId: string;
  facilityName?: string;
  service: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  token: string;
  createdAt: string;
}
