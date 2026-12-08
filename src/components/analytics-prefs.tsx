"use client";

import { useEffect, useState } from "react";

import config from "@/content/analytics.json";
import { browserSaysNo, isExcluded, setExcluded } from "@/lib/analytics";

export function AnalyticsPrefs() {
  const [excluded, setEx] = useState(false);
  const [gpc, setGpc] = useState(false);
  useEffect(() => {
    setEx(isExcluded());
    setGpc(browserSaysNo());
  }, []);

  const off = excluded || gpc;
  return (
    <div className="mt-10">
      <p aria-live="polite" className="rounded-2xl bg-surface/70 p-5 ring-1 ring-line/10">
        {gpc
          ? "Your browser is sending a privacy preference, so analytics are off here no matter what this page says."
          : excluded
            ? "This browser is excluded. Nothing is measured here."
            : config.goatcounterCode
              ? "Analytics are on in this browser."
              : "Analytics aren't switched on for this site yet, so nothing is being measured."}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            setExcluded(true);
            setEx(true);
          }}
          disabled={excluded}
          className="btn-ghost px-6 py-3 disabled:opacity-50"
        >
          Exclude this browser
        </button>
        <button
          type="button"
          onClick={() => {
            setExcluded(false);
            setEx(false);
          }}
          disabled={!excluded}
          className="btn-primary px-6 py-3 disabled:opacity-50"
        >
          Allow analytics in this browser
        </button>
      </div>
      {!off && <p className="mt-4 text-sm text-muted">Reload the portfolio after changing this.</p>}
    </div>
  );
}
