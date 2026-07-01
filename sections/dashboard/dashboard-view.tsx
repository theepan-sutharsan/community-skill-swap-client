"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDashboard } from "@/services/dashboard";
import { DashboardData } from "@/types";
import { Card } from "@/components/ui/card";

export function DashboardView() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    getDashboard().then(setData);
  }, []);

  if (!data) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1 className="page-title">My Dashboard</h1>

      <Card title="Skills I Offer">
        {data.my_skills_offered.length === 0 ? (
          <p>No skills yet. Go to Add Skill page.</p>
        ) : (
          <ul>
            {data.my_skills_offered.map((s) => (
              <li key={s.id}>
                {s.skill_name} - {s.level}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Skills I Want">
        {data.my_skills_wanted.length === 0 ? (
          <p>No skills wanted yet.</p>
        ) : (
          <ul>
            {data.my_skills_wanted.map((s) => (
              <li key={s.id}>
                {s.skill_name} - {s.level}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Community Skills — Browse & Swap">
        {data.community_skills_offered.length === 0 ? (
          <p>No other members have posted skills yet.</p>
        ) : (
          <ul>
            {data.community_skills_offered.map((s) => (
              <li key={s.id} style={{ marginBottom: 8 }}>
                <Link
                  href={`/member/swap-requests/new?receiver=${s.user_id}&name=${encodeURIComponent(s.user_name ?? "")}&skill=${encodeURIComponent(s.skill_name ?? "")}`}
                >
                  {s.skill_name} ({s.level})
                </Link>
                {" "}
                — offered by {s.user_name}
                {s.user_location ? ` · ${s.user_location}` : ""}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Requests I Sent">
        {data.requests_sent.length === 0 ? (
          <p>No requests sent.</p>
        ) : (
          <ul>
            {data.requests_sent.map((r) => (
              <li key={r.id}>
                To: {r.receiver_name} - Status: {r.status}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Requests I Received">
        {data.requests_received.length === 0 ? (
          <p>No requests received.</p>
        ) : (
          <ul>
            {data.requests_received.map((r) => (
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

      <Card title="My Sessions">
        {data.confirmed_sessions.length === 0 ? (
          <p>No sessions yet.</p>
        ) : (
          <ul>
            {data.confirmed_sessions.map((s) => (
              <li key={s.id}>
                <Link href={`/member/sessions/${s.id}`}>
                  {new Date(s.scheduled_at).toLocaleString()} at {s.location_or_link}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
