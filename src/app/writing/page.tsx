import type { Metadata } from "next";

import { Nav } from "@/components/nav";
import { PostList } from "@/components/post-list";
import { Page } from "@/components/row";
import { SiteFooter } from "@/components/site-footer";
import { getPosts } from "@/lib/writing";
import { SITE_URL, shareImage } from "@/lib/share";

const description = "Engineering notes from Adib Akkari: real problems, measurements, and what I learned.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  openGraph: { type: "website", url: `${SITE_URL}/writing/`, title: "Writing · Adib Akkari", description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: "Writing · Adib Akkari", description, images: [shareImage] },
};

export default function WritingIndex() {
  const posts = getPosts();
  return (
    <>
      <Nav />
      <main id="main">
        <Page>
          <div className="pb-14 pt-10 md:pt-[4.5rem]">
            <h1 className="font-serif text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.012em] md:text-[2.125rem]">Writing</h1>
            <p className="mt-3.5 max-w-[54ch]">
              Written when there&apos;s a real problem, a measurement, and something I learned. No posting schedule.
            </p>
          </div>
          <PostList posts={posts} />
        </Page>
      </main>
      <SiteFooter />
    </>
  );
}
