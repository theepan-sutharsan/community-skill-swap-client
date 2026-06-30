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

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ name, email, password, location });
      toast.success("Account created! Please login.");
      router.push("/auth/login");
    } catch {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <GuestGuard>
      <PublicNav />
      <div className="main-content">
        <h1 className="page-title">Register</h1>

        <div className="box" style={{ maxWidth: "400px" }}>
          <form onSubmit={handleSubmit}>
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Input label="Location (optional)" value={location} onChange={(e) => setLocation(e.target.value)} />
            <Button type="submit" disabled={loading}>
              {loading ? "Please wait..." : "Create Account"}
            </Button>
          </form>

          <p style={{ marginTop: "16px" }}>
            Already have account? <Link href="/auth/login">Login here</Link>
          </p>
        </div>
      </div>
    </GuestGuard>
  );
}
