"use client";

import { useEffect } from "react";

const PING_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

export default function KeepAlive() {
  useEffect(() => {
    const pingBackend = async () => {
      try {
        await fetch("/api/keep-alive", { cache: "no-store" });
      } catch {
        // Silently ignore ping network errors in client
      }
    };

    // Initial ping after 3 seconds so it doesn't block initial page load
    const initialTimer = setTimeout(() => {
      pingBackend();
    }, 3000);

    // Periodic ping every 10 minutes
    const interval = setInterval(pingBackend, PING_INTERVAL_MS);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  return null;
}
