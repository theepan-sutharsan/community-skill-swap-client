import { Card } from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="page-title">Admin Dashboard</h1>
      <Card title="Welcome">
        <p>Use the menu above to manage Users and Skills.</p>
      </Card>
    </div>
  );
}
