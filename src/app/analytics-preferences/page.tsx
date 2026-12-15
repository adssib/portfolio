import type { Metadata } from "next";
import Link from "next/link";

import { AnalyticsPrefs } from "@/components/analytics-prefs";
import { Nav } from "@/components/nav";
import { Page } from "@/components/row";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Analytics preferences",
  description: "What this portfolio measures, and how to switch it off in your browser.",
};

export default function AnalyticsPreferencesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Page>
          <div className="pb-16 pt-16 md:pt-[4.5rem]">
            <h1 className="font-serif text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.012em] md:text-[2.125rem]">Analytics preferences</h1>
            <p className="mt-3.5 max-w-[54ch]">
              Analytics are on unless your browser sends a privacy signal (Global Privacy Control or Do Not Track), in which case I honour it.
            </p>
            <p className="mt-3 max-w-[54ch] text-soft">
              I measure page views, which links get clicked, which sections people scroll to, and how long a section is actually in view while the tab
              is open and focused. I don&apos;t record your screen, anything you type, or anything in your other tabs. There are no cookies.
            </p>
            <AnalyticsPrefs />
            <p className="mt-5 max-w-[54ch] text-sm text-muted">
              This applies to this browser on this device. Do it again on each device you use. Clearing site data can reset it.
            </p>
            <p className="mt-6">
              <Link href="/" className="link">
                Return to the portfolio
              </Link>
            </p>
          </div>
        </Page>
      </main>
      <SiteFooter />
    </>
  );
}
