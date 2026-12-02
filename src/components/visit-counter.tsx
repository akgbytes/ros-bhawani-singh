"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const countFormat = new Intl.NumberFormat("en-IN");

async function recordVisit(): Promise<number | null> {
  const options = {
    method: "POST",
    headers: { "X-Visit-Counter": "1" },
    signal: AbortSignal.timeout(5000),
  };
  let response = await fetch("/api/visits", options);
  if (response.status === 202) response = await fetch("/api/visits", options);
  if (response.status !== 200) return null;

  const { count } = await response.json();
  return Number.isSafeInteger(count) && count >= 0 ? count : null;
}

export function VisitCounter() {
  const pathname = usePathname();
  const [count, setCount] = useState<number | "Unavailable" | null>(null);

  useEffect(() => {
    let active = true;

    async function updateCount() {
      let currentCount: number | null = null;
      try {
        // Tabs share the cookie. Serialize requests while it is being established.
        currentCount = navigator.locks
          ? await navigator.locks.request("ros-visit-counter", recordVisit)
          : await recordVisit();
      } catch {
        // The counter can try again on the next navigation.
      }

      if (active) setCount((previous) => currentCount ?? previous ?? "Unavailable");
    }

    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) void updateCount();
    }

    void updateCount();
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      active = false;
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [pathname]);

  const displayCount = typeof count === "number" ? countFormat.format(count) : count ?? "Loading…";

  return (
    <p className="mt-1 text-sm font-semibold" role="status">
      Total visits <span className="tabular-nums">{displayCount}</span>
    </p>
  );
}
