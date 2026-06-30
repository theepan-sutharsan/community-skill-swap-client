import apiClient from "@/lib/api-client";
import { SwapRequest } from "@/types/swap-request";

export async function getSwapRequests(sent?: boolean, received?: boolean) {
  const params: Record<string, string> = {};
  if (sent) params.sent = "1";
  if (received) params.received = "1";

  const res = await apiClient.get<{ swap_requests: SwapRequest[] }>(
    "/api/swap-requests/",
    { params }
  );
  return res.data.swap_requests;
}

export async function getSwapRequest(id: number) {
  const res = await apiClient.get<{ swap_request: SwapRequest }>(
    `/api/swap-requests/${id}`
  );
  return res.data.swap_request;
}

export async function createSwapRequest(data: {
  receiver_id: number;
  message?: string;
}) {
  const res = await apiClient.post("/api/swap-requests/", data);
  return res.data;
}

export async function respondSwapRequest(id: number, action: "accepted" | "declined") {
  const res = await apiClient.put(`/api/swap-requests/${id}/respond`, { action });
  return res.data;
}

export async function deleteSwapRequest(id: number) {
  const res = await apiClient.delete(`/api/swap-requests/${id}`);
  return res.data;
}
