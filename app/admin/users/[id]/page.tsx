"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getUsers, updateUser, deleteUser } from "@/services/user";
import { User } from "@/types/user";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminUserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const userId = Number(params.id);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState("member");

  useEffect(() => {
    getUsers().then((users) => {
      const found = users.find((u) => u.id === userId);
      if (found) {
        setUser(found);
        setRole(found.role);
      }
    });
  }, [userId]);

  async function handleUpdateRole() {
    try {
      await updateUser(userId, { role: role as "member" | "admin" });
      toast.success("Role updated");
    } catch {
      toast.error("Update failed");
    }
  }

  async function handleDelete() {
    if (!confirm("Delete this user?")) return;
    try {
      await deleteUser(userId);
      toast.success("User deleted");
      router.push("/admin/users");
    } catch {
      toast.error("Delete failed");
    }
  }

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="page-title">User: {user.name}</h1>

      <div className="box">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Location:</strong> {user.location || "None"}</p>

        <Select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={[
            { value: "member", label: "Member" },
            { value: "admin", label: "Admin" },
          ]}
        />

        <Button onClick={handleUpdateRole}>Save Role</Button>
        {" "}
        <Button variant="danger" onClick={handleDelete}>Delete User</Button>
      </div>
    </div>
  );
}
