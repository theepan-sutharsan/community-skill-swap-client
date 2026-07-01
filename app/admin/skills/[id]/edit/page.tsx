"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getSkill, updateSkill } from "@/services/skill";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminEditSkillPage() {
  const params = useParams();
  const router = useRouter();
  const skillId = Number(params.id);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getSkill(skillId).then((skill) => {
      setName(skill.name);
      setCategory(skill.category);
    });
  }, [skillId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await updateSkill(skillId, { name, category });
      toast.success("Updated!");
      router.push("/admin/skills");
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Edit Skill</h1>
      <Card>
        <form onSubmit={handleSubmit}>
          <Input label="Skill Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Update"}</Button>
        </form>
      </Card>
    </div>
  );
}
