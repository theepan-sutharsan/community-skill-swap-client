"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSkill } from "@/services/skill";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminNewSkillPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createSkill({ name, category });
      toast.success("Skill added!");
      router.push("/admin/skills");
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Add New Skill</h1>
      <Card>
        <form onSubmit={handleSubmit}>
          <Input label="Skill Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Music, Tech, Fitness..." required />
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
        </form>
      </Card>
    </div>
  );
}
