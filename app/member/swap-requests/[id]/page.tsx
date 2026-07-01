import { SwapRequestDetailView } from "@/sections/swap-requests/view/swap-request-detail-view";

export default async function SwapRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SwapRequestDetailView id={Number(id)} />;
}
