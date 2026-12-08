"use client";

import { useEffect } from "react";

import { analyticsOn, goatcounterCode, track } from "@/lib/analytics";

const TICK_MS = 10_000;

/** Page views, link clicks, sections explored and active time in visible sections.
 *  It never reads typed text, the screen, or other tabs. */
export function Analytics() {
  useEffect(() => {
    if (!analyticsOn()) return;

    // 1. Page views: GoatCounter's own script
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${goatcounterCode}.goatcounter.com/count`;
    document.head.appendChild(s);

    // 2. Link clicks (the link's text and where it goes, nothing else)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const label = (a.getAttribute("aria-label") || a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40);
      let host = "";
      try {
        host = new URL(a.href, location.href).host;
      } catch {}
      track(`click/${label || host}`, `Click: ${label || host} → ${host}`);
    };
    document.addEventListener("click", onClick);

    // 3. Sections explored + 4. active time while a section is visible, the tab is in front and focused
    const visible = new Set<string>();
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const id = (en.target as HTMLElement).id;
          if (en.isIntersecting) {
            visible.add(id);
            if (!seen.has(id)) {
              seen.add(id);
              track(`section/${id}`, `Section viewed: ${id}`);
            }
          } else visible.delete(id);
        }
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll("main section[id], footer[id]").forEach((el) => io.observe(el));

    const timer = window.setInterval(() => {
      if (document.hidden || !document.hasFocus()) return;
      visible.forEach((id) => track(`active/${id}`, `Active 10s in: ${id}`));
    }, TICK_MS);

    return () => {
      document.removeEventListener("click", onClick);
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
