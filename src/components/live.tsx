"use client";

import { useEffect, useState } from "react";

/** Adib's local time (Eastern time), refreshed every 30 s. null until mounted so the
 *  static HTML never disagrees with the browser. */
export function useLocalTime() {
  const [t, setT] = useState<{ label: string; hour: number } | null>(null);
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const label = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Toronto",
        hour: "numeric",
        minute: "2-digit",
      }).format(d);
      const hour =
        Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Toronto", hour: "numeric", hour12: false }).format(d)) % 24;
      setT({ label, hour });
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export type Chess = { loaded: boolean; rating: number | null; games: number; online: boolean };

/** Live bullet rating from Lichess's public API. If the request fails the UI
 *  falls back to the static copy, so nothing breaks offline. */
export function useLichess(): Chess {
  const [s, setS] = useState<Chess>({ loaded: false, rating: null, games: 0, online: false });
  useEffect(() => {
    const c = new AbortController();
    fetch("https://lichess.org/api/user/AdibAkkari", { signal: c.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) =>
        setS({
          loaded: true,
          rating: typeof j?.perfs?.bullet?.rating === "number" ? j.perfs.bullet.rating : null,
          games: j?.perfs?.bullet?.games ?? 0,
          online: !!j?.online,
        })
      )
      .catch(() => {});
    return () => c.abort();
  }, []);
  return s;
}

export const CHALLENGE_URL = "https://lichess.org/?user=AdibAkkari#friend";
