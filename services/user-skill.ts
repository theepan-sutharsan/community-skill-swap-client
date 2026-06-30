import apiClient from "@/lib/api-client";
import { UserSkill } from "@/types/user-skill";

export async function getUserSkills(type?: string, userId?: number) {
  const params: Record<string, string> = {};
  if (type) params.type = type;
  if (userId) params.user_id = String(userId);

  const res = await apiClient.get<{ user_skills: UserSkill[] }>(
    "/api/user-skills/",
    { params }
  );
  return res.data.user_skills;
}

export async function createUserSkill(data: {
  skill_id: number;
  type: "offered" | "wanted";
  level: "beginner" | "intermediate" | "expert";
}) {
  const res = await apiClient.post("/api/user-skills/", data);
  return res.data;
}

export async function updateUserSkill(
  id: number,
  data: { type?: string; level?: string }
) {
  const res = await apiClient.put(`/api/user-skills/${id}`, data);
  return res.data;
}

export async function deleteUserSkill(id: number) {
  const res = await apiClient.delete(`/api/user-skills/${id}`);
  return res.data;
}
