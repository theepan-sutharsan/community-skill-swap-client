export type User = {
  id: number;
  name: string;
  email: string;
  role: "member" | "admin";
  bio?: string | null;
  location?: string | null;
  avatar_url?: string | null;
  created_at?: string;
};

export type LoginResponse = {
  access_token: string;
  user: User;
};
