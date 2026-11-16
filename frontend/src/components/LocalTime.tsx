"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Helsinki",
});

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

// Renders nothing on the server, so the prerendered page never shows a stale time.
export function LocalTime() {
  const time = useSyncExternalStore<string | null>(
    subscribe,
    () => formatter.format(new Date()),
    () => null,
  );

  return <span>{time ? `${time} in Vantaa` : ""}</span>;
}
