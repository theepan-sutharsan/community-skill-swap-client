"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";

type Props = {
  children: React.ReactNode;
  roles?: ("member" | "admin")[];
};

export function AuthGuard({ children, roles }: Props) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
    if (!loading && user && roles && !roles.includes(user.role)) {
      router.push("/");
    }
  }, [user, loading, router, roles]);

  if (loading) {
    return <p className="p-8 text-center">Loading...</p>;
  }

  if (!user) return null;
  if (roles && !roles.includes(user.role)) return null;

  return <>{children}</>;
}

export function GuestGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/member/dashboard");
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return <p className="p-8 text-center">Loading...</p>;
  }

  if (user) return null;

  return <>{children}</>;
}
