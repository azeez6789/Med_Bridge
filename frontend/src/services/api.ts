import type { AppointmentSummary, FacilitySummary } from "../types/index";

interface ApiResponse<T> {
  data: T;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const payload: unknown = await response.json();
  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string"
        ? payload.error
        : `API request failed with status ${response.status}.`;
    throw new Error(message);
  }
  return payload as T;
}

export async function searchFacilities(query = ""): Promise<FacilitySummary[]> {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  const suffix = params.size > 0 ? `?${params.toString()}` : "";
  const response = await request<ApiResponse<FacilitySummary[]>>(`/facilities${suffix}`);
  return response.data;
}

export async function listAppointments(): Promise<AppointmentSummary[]> {
  const response = await request<ApiResponse<AppointmentSummary[]>>("/appointments");
  return response.data;
}

export async function requestAppointment(
  appointment: Omit<AppointmentSummary, "id" | "status" | "token">,
): Promise<AppointmentSummary> {
  const response = await request<ApiResponse<AppointmentSummary>>("/appointments", {
    method: "POST",
    body: JSON.stringify(appointment),
  });
  return response.data;
}
