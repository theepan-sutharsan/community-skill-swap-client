"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSwapRequests } from "@/services/swap-request";
import { SwapRequest } from "@/types/swap-request";
import { Card } from "@/components/ui/card";

export function SwapRequestListView() {
  const [sent, setSent] = useState<SwapRequest[]>([]);
  const [received, setReceived] = useState<SwapRequest[]>([]);

  useEffect(() => {
    getSwapRequests(true, false).then(setSent);
    getSwapRequests(false, true).then(setReceived);
  }, []);

  return (
    <div>
      <h1 className="page-title">Swap Requests</h1>

      <Card title="Sent by Me">
        {sent.length === 0 ? (
          <p>No sent requests.</p>
        ) : (
          <ul>
            {sent.map((r) => (
              <li key={r.id}>
                To: {r.receiver_name} - Status: {r.status}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Received by Me">
        {received.length === 0 ? (
          <p>No received requests.</p>
        ) : (
          <ul>
            {received.map((r) => (
              <li key={r.id}>
                <Link href={`/member/swap-requests/${r.id}`}>
                  From: {r.sender_name}
                </Link>
                {" "}- Status: {r.status}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
