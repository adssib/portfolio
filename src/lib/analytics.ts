import config from "@/content/analytics.json";

const KEY = "analytics-excluded";

declare global {
  interface Window {
    goatcounter?: { count?: (o: { path: string; title?: string; event?: boolean }) => void };
  }
}

/** True when the browser itself asks not to be tracked (Global Privacy Control or Do Not Track). */
export function browserSaysNo(): boolean {
  if (typeof navigator === "undefined") return false;
  const n = navigator as Navigator & { globalPrivacyControl?: boolean };
  return n.globalPrivacyControl === true || n.doNotTrack === "1";
}

export function isExcluded(): boolean {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setExcluded(value: boolean) {
  try {
    if (value) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
    // GoatCounter's own "ignore me" flag, so its script also stays quiet
    if (value) localStorage.setItem("skipgc", "t");
    else localStorage.removeItem("skipgc");
  } catch {}
}

/** The published site. Previews and local runs are served from other hosts and must not count. */
const LIVE_HOST = "adssib.github.io";

function onLiveSite(): boolean {
  return typeof location !== "undefined" && location.hostname === LIVE_HOST;
}

export function analyticsOn(): boolean {
  return !!config.goatcounterCode && onLiveSite() && !browserSaysNo() && !isExcluded();
}

export const goatcounterCode = config.goatcounterCode;

/** Send a named event. Quietly does nothing if analytics are off or not loaded yet. */
export function track(name: string, title?: string) {
  if (!analyticsOn()) return;
  window.goatcounter?.count?.({ path: name, title: title ?? name, event: true });
}
