"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { createSession, getSession } from "@/services/session";
import { Session } from "@/types/session";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function SessionScheduleForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const swapId = searchParams.get("swap") || "";
  const [scheduledAt, setScheduledAt] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createSession({
        swap_request_id: Number(swapId),
        scheduled_at: new Date(scheduledAt).toISOString(),
        location_or_link: location,
        notes,
      });
      toast.success("Session saved!");
      router.push("/member/sessions");
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Schedule Session</h1>
      <Card>
        <form onSubmit={handleSubmit}>
          <Input label="Date & Time" type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} required />
          <Input label="Location or Link" value={location} onChange={(e) => setLocation(e.target.value)} required />
          <Textarea label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Session"}</Button>
        </form>
      </Card>
    </div>
  );
}

export function SessionDetailView({ id }: { id: number }) {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    getSession(id).then(setSession);
  }, [id]);

  if (!session) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="page-title">Session Details</h1>
      <Card>
        <p><strong>When:</strong> {new Date(session.scheduled_at).toLocaleString()}</p>
        <p><strong>Where:</strong> {session.location_or_link}</p>
        <p><strong>Notes:</strong> {session.notes || "None"}</p>
      </Card>
    </div>
  );
}
