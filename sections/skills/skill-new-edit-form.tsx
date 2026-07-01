"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getSkills } from "@/services/skill";
import { createUserSkill } from "@/services/user-skill";
import { Skill } from "@/types/skill";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function SkillNewForm() {
  const router = useRouter();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillId, setSkillId] = useState("");
  const [type, setType] = useState("offered");
  const [level, setLevel] = useState("beginner");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getSkills().then(setSkills);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!skillId) {
      toast.error("Pick a skill");
      return;
    }

    setLoading(true);
    try {
      await createUserSkill({
        skill_id: Number(skillId),
        type: type as "offered" | "wanted",
        level: level as "beginner" | "intermediate" | "expert",
      });
      toast.success("Skill added!");
      router.push("/member/dashboard");
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Add Skill to My Profile</h1>
      <Card>
        <form onSubmit={handleSubmit}>
          <Select
            label="Skill"
            value={skillId}
            onChange={(e) => setSkillId(e.target.value)}
            options={[
              { value: "", label: "Select..." },
              ...skills.map((s) => ({ value: String(s.id), label: s.name })),
            ]}
          />
          <Select
            label="Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            options={[
              { value: "offered", label: "I can teach this" },
              { value: "wanted", label: "I want to learn this" },
            ]}
          />
          <Select
            label="Level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            options={[
              { value: "beginner", label: "Beginner" },
              { value: "intermediate", label: "Intermediate" },
              { value: "expert", label: "Expert" },
            ]}
          />
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
        </form>
      </Card>
    </div>
  );
}
