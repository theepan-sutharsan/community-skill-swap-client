"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSessions } from "@/services/session";
import { Session } from "@/types/session";

export function SessionListView() {
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    getSessions().then(setSessions);
  }, []);

  return (
    <div>
      <h1 className="page-title">My Sessions</h1>

      {sessions.length === 0 ? (
        <div className="box"><p>No sessions yet.</p></div>
      ) : (
        <table className="simple-table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Location</th>
              <th>View</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.id}>
                <td>{new Date(s.scheduled_at).toLocaleString()}</td>
                <td>{s.location_or_link}</td>
                <td>
                  <Link href={`/member/sessions/${s.id}`}>Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
