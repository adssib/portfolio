import type { Metadata } from "next";
import Link from "next/link";

import { Nav } from "@/components/nav";
import { Page } from "@/components/row";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main">
        <Page>
          <div className="pt-10 md:pt-[4.5rem]">
            <h1 className="font-serif text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.012em] md:text-[2.125rem]">Wrong trail.</h1>
            <p className="mt-3.5 max-w-[54ch]">This page doesn&apos;t exist.</p>
            <p className="mt-4">
              <Link href="/" className="link">
                Back to the homepage
              </Link>
            </p>
          </div>
        </Page>
      </main>
    </>
  );
}
