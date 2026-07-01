import apiClient from "@/lib/api-client";
import { LoginResponse, User } from "@/types/user";

export async function register(data: {
  name: string;
  email: string;
  password: string;
  location?: string;
}) {
  const res = await apiClient.post("/api/auth/register", data);
  return res.data;
}

export async function login(email: string, password: string) {
  const res = await apiClient.post<LoginResponse>("/api/auth/login", {
    email,
    password,
  });
  return res.data;
}

export async function getMe() {
  const res = await apiClient.get<{ user: User }>("/api/auth/me");
  return res.data.user;
}

export async function getUsers() {
  const res = await apiClient.get<{ users: User[] }>("/api/users/");
  return res.data.users;
}

export async function updateUser(id: number, data: Partial<User>) {
  const res = await apiClient.put(`/api/users/${id}`, data);
  return res.data;
}

export async function deleteUser(id: number) {
  const res = await apiClient.delete(`/api/users/${id}`);
  return res.data;
}
