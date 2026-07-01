"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { getSwapRequest, respondSwapRequest } from "@/services/swap-request";
import { SwapRequest } from "@/types/swap-request";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function SwapRequestDetailView({ id }: { id: number }) {
  const router = useRouter();
  const [request, setRequest] = useState<SwapRequest | null>(null);

  useEffect(() => {
    getSwapRequest(id).then(setRequest);
  }, [id]);

  async function handleRespond(action: "accepted" | "declined") {
    try {
      await respondSwapRequest(id, action);
      toast.success("Done!");
      router.push("/member/swap-requests");
    } catch {
      toast.error("Failed");
    }
  }

  if (!request) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="page-title">Swap Request Details</h1>

      <Card>
        <p><strong>From:</strong> {request.sender_name}</p>
        <p><strong>To:</strong> {request.receiver_name}</p>
        <p><strong>Status:</strong> {request.status}</p>
        <p><strong>Message:</strong> {request.message || "None"}</p>

        {request.status === "pending" && (
          <p style={{ marginTop: "12px" }}>
            <Button onClick={() => handleRespond("accepted")}>Accept</Button>
            {" "}
            <Button variant="danger" onClick={() => handleRespond("declined")}>Decline</Button>
          </p>
        )}

        {request.status === "accepted" && (
          <p style={{ marginTop: "12px" }}>
            <Link href={`/member/sessions/new?swap=${request.id}`}>Schedule Session</Link>
          </p>
        )}
      </Card>
    </div>
  );
}
