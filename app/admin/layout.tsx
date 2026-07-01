import { AuthGuard } from "@/components/auth-guard";
import { SidebarNav } from "@/components/sidebar-nav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard roles={["admin"]}>
      <SidebarNav role="admin" />
      <div className="main-content">{children}</div>
    </AuthGuard>
  );
}
