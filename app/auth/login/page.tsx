"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { useAuth } from "@/providers/auth-provider";
import { GuestGuard } from "@/components/auth-guard";
import { PublicNav } from "@/components/sidebar-nav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Login OK!");
      const savedUser = localStorage.getItem("user");
      const parsed = savedUser ? JSON.parse(savedUser) : null;
      if (parsed?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/member/dashboard");
      }
    } catch {
      toast.error("Wrong email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <GuestGuard>
      <PublicNav />
      <div className="main-content ">
        <h1 className="page-title">Login</h1>

        <div className="box" style={{ maxWidth: "400px" }}>
          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? "Please wait..." : "Login"}
            </Button>
          </form>

          <p style={{ marginTop: "16px" }}>
            New user? <Link href="/auth/register">Register here</Link>
          </p>
        </div>
      </div>
    </GuestGuard>
  );
}
