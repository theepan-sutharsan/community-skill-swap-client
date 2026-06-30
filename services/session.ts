import apiClient from "@/lib/api-client";
import { Session } from "@/types/session";

export async function getSessions() {
  const res = await apiClient.get<{ sessions: Session[] }>("/api/sessions/");
  return res.data.sessions;
}

export async function getSession(id: number) {
  const res = await apiClient.get<{ session: Session }>(`/api/sessions/${id}`);
  return res.data.session;
}

export async function createSession(data: {
  swap_request_id: number;
  scheduled_at: string;
  location_or_link: string;
  notes?: string;
}) {
  const res = await apiClient.post("/api/sessions/", data);
  return res.data;
}

export async function updateSession(
  id: number,
  data: Partial<{
    scheduled_at: string;
    location_or_link: string;
    notes: string;
  }>
) {
  const res = await apiClient.put(`/api/sessions/${id}`, data);
  return res.data;
}

export async function deleteSession(id: number) {
  const res = await apiClient.delete(`/api/sessions/${id}`);
  return res.data;
}
