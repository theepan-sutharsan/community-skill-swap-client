"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { createSwapRequest } from "@/services/swap-request";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function SwapRequestForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const receiverId = searchParams.get("receiver") || "";
  const receiverName = searchParams.get("name") || "";
  const skillName = searchParams.get("skill") || "";
  const [message, setMessage] = useState(
    skillName
      ? `Hi! I'm interested in your ${skillName} offering.`
      : ""
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!receiverId) {
      toast.error("No member selected");
      return;
    }

    setLoading(true);
    try {
      await createSwapRequest({ receiver_id: Number(receiverId), message });
      toast.success("Request sent!");
      router.push("/member/swap-requests");
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Send Swap Request</h1>
      <Card>
        <p>
          Sending swap request to{" "}
          <strong>{receiverName || `member #${receiverId}`}</strong>
          {skillName ? ` for their ${skillName} skill` : ""}
        </p>
        <form onSubmit={handleSubmit}>
          <Textarea label="Message (optional)" value={message} onChange={(e) => setMessage(e.target.value)} />
          <Button type="submit" disabled={loading}>{loading ? "Sending..." : "Send"}</Button>
        </form>
      </Card>
    </div>
  );
}
