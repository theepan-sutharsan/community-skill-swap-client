export type DashboardData = {
  my_skills_offered: import("./user-skill").UserSkill[];
  my_skills_wanted: import("./user-skill").UserSkill[];
  community_skills_offered: import("./user-skill").UserSkill[];
  requests_sent: import("./swap-request").SwapRequest[];
  requests_received: import("./swap-request").SwapRequest[];
  confirmed_sessions: import("./session").Session[];
};
