import apiClient from "@/lib/api-client";
import { DashboardData } from "@/types";

export async function getDashboard() {
  const res = await apiClient.get<DashboardData>("/api/dashboard/");
  return res.data;
}
