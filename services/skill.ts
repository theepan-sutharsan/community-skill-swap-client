import apiClient from "@/lib/api-client";
import { Skill } from "@/types/skill";

export async function getSkills(q?: string, category?: string) {
  const params: Record<string, string> = {};
  if (q) params.q = q;
  if (category) params.category = category;

  const res = await apiClient.get<{ skills: Skill[] }>("/api/skills/", { params });
  return res.data.skills;
}

export async function getSkill(id: number) {
  const res = await apiClient.get<{ skill: Skill }>(`/api/skills/${id}`);
  return res.data.skill;
}

export async function createSkill(data: { name: string; category: string }) {
  const res = await apiClient.post("/api/skills/", data);
  return res.data;
}

export async function updateSkill(id: number, data: { name: string; category: string }) {
  const res = await apiClient.put(`/api/skills/${id}`, data);
  return res.data;
}

export async function deleteSkill(id: number) {
  const res = await apiClient.delete(`/api/skills/${id}`);
  return res.data;
}

export async function importSkillsCsv(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await apiClient.post("/api/skills/import-csv", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data as {
    message: string;
    imported: number;
    skipped: number;
    errors: string[];
  };
}

// Helper to download file from API
function downloadFile(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

export async function exportSkillsCsv() {
  const res = await apiClient.get("/api/skills/export/csv", {
    responseType: "blob",
  });
  downloadFile(res.data, "skills.csv");
}

export async function exportSkillsPdf() {
  const res = await apiClient.get("/api/skills/export/pdf", {
    responseType: "blob",
  });
  downloadFile(res.data, "skills.pdf");
}
