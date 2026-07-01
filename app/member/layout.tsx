import { AuthGuard } from "@/components/auth-guard";
import { SidebarNav } from "@/components/sidebar-nav";

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard roles={["member", "admin"]}>
      <SidebarNav role="member" />
      <div className="main-content">{children}</div>
    </AuthGuard>
  );
}
