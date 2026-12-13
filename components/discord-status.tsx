"use client";

import { useEffect, useState } from "react";

const LABELS = { online: "online", idle: "idle", dnd: "do not disturb", offline: "offline" } as const;
type Status = keyof typeof LABELS;

/** Plain-text Discord presence from Lanyard; renders nothing until it loads. */
export function DiscordStatus() {
  const userId = process.env.NEXT_PUBLIC_DISCORD_USER_ID;
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    fetch(`https://api.lanyard.rest/v1/users/${userId}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((body) => {
        const value = body?.data?.discord_status;
        if (value && value in LABELS) setStatus(value as Status);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [userId]);

  if (!status) return null;
  return <span className="status">Discord: {LABELS[status]}</span>;
}
