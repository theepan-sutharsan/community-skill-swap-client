"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  getSkills,
  deleteSkill,
  importSkillsCsv,
  exportSkillsCsv,
  exportSkillsPdf,
} from "@/services/skill";
import { Skill } from "@/types/skill";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function loadSkills() {
    const data = await getSkills();
    setSkills(data);
  }

  useEffect(() => {
    loadSkills();
  }, []);

  async function handleDelete(id: number) {
    if (!confirm("Delete this skill?")) return;
    try {
      await deleteSkill(id);
      toast.success("Deleted");
      loadSkills();
    } catch {
      toast.error("Delete failed");
    }
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    try {
      const result = await importSkillsCsv(file);
      toast.success(`Imported ${result.imported} skills`);
      loadSkills();
    } catch {
      toast.error("Import failed");
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  return (
    <div>
      <h1 className="page-title">Skills List (Admin)</h1>

      <div className="box">
        <input ref={fileInputRef} type="file" accept=".csv" onChange={handleImport} style={{ display: "none" }} />
        <Button variant="secondary" onClick={() => fileInputRef.current?.click()} disabled={importing}>
          {importing ? "Importing..." : "Import CSV"}
        </Button>
        {" "}
        <Button variant="secondary" onClick={() => exportSkillsCsv()}>Export CSV</Button>
        {" "}
        <Button variant="secondary" onClick={() => exportSkillsPdf()}>Export PDF</Button>
        {" "}
        <Link href="/admin/skills/new"><Button>Add Skill</Button></Link>

        <p style={{ marginTop: "12px", color: "#666" }}>
          CSV format: name,category (see api/sample_skills.csv)
        </p>
      </div>

      <table className="simple-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.id}>
              <td>{skill.name}</td>
              <td>{skill.category}</td>
              <td>
                <Link href={`/admin/skills/${skill.id}/edit`}>Edit</Link>
                {" | "}
                <button onClick={() => handleDelete(skill.id)} style={{ color: "red", border: "none", background: "none", cursor: "pointer" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
