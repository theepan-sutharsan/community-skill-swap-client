import { SessionDetailView } from "@/sections/sessions/session-schedule-form";

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SessionDetailView id={Number(id)} />;
}
