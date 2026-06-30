"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";

type NavItem = {
  href: string;
  label: string;
};

const memberLinks: NavItem[] = [
  { href: "/member/dashboard", label: "Dashboard" },
  { href: "/member/skills/new", label: "Add Skill" },
  { href: "/member/swap-requests", label: "Swap Requests" },
  { href: "/member/sessions", label: "Sessions" },
  { href: "/member/profile", label: "Profile" },
];

const adminLinks: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/skills", label: "Skills" },
];

export function SidebarNav({ role }: { role: "member" | "admin" }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const links = role === "admin" ? adminLinks : memberLinks;

  return (
    <div className="top-nav">
      <strong style={{ marginRight: "20px" }}>SkillSwap</strong>
      <span style={{ marginRight: "20px", color: "#666" }}>Hello, {user?.name}</span>

      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? "active" : ""}
        >
          {link.label}
        </Link>
      ))}

      <button onClick={logout} style={{ float: "right" }}>
        Logout
      </button>
    </div>
  );
}

export function PublicNav() {
  const { user, logout } = useAuth();

  return (
    <div className="top-nav">
      <Link href="/" style={{ fontWeight: "bold", marginRight: "20px" }}>
        SkillSwap
      </Link>

      {user ? (
        <>
          <Link
            href={user.role === "admin" ? "/admin/dashboard" : "/member/dashboard"}
          >
            Dashboard
          </Link>
          <button onClick={logout} style={{ float: "right" }}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link href="/auth/login">Login</Link>
          <Link href="/auth/register">Register</Link>
        </>
      )}
    </div>
  );
}
