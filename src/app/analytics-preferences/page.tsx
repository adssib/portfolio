import type { Metadata } from "next";
import Link from "next/link";

import { AnalyticsPrefs } from "@/components/analytics-prefs";
import { Nav } from "@/components/nav";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Analytics preferences",
  description: "What this portfolio measures, and how to switch it off in your browser.",
};

export default function AnalyticsPreferencesPage() {
  return (
    <>
      <Nav />
      <main id="main" className="pt-16">
        <Section id="analytics">
          <p className="eyebrow mb-5">Privacy</p>
          <h1 className="font-serif text-[clamp(2.75rem,6vw,4.75rem)] leading-none tracking-[-0.02em]">Analytics preferences</h1>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted">
            Analytics are on unless your browser sends a privacy signal (Global Privacy Control or Do Not Track), in which case I honour it.
          </p>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-muted">
            I measure page views, which links get clicked, which sections people scroll to, and how long a section is actually in view while the tab is open and focused. I don&apos;t record your screen, anything you type
            (including in the contact form), or anything in your other tabs. There are no cookies.
          </p>
          <AnalyticsPrefs />
          <p className="mt-6 max-w-2xl text-sm text-muted">
            This applies to this browser on this device. Do it again on each device you use. Clearing site data can reset it.
          </p>
          <Link href="/" className="link mt-8 inline-block font-medium">
            Return to the portfolio
          </Link>
        </Section>
      </main>
    </>
  );
}
