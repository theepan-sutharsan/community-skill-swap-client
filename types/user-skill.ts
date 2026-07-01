export type UserSkill = {
  id: number;
  user_id: number;
  skill_id: number;
  skill_name?: string;
  type: "offered" | "wanted";
  level: "beginner" | "intermediate" | "expert";
  created_at?: string;
  user_name?: string;
  user_location?: string | null;
};
