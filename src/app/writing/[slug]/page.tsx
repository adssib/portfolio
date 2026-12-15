import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Mdx } from "@/components/mdx";
import { Nav } from "@/components/nav";
import { Page } from "@/components/row";
import { SiteFooter } from "@/components/site-footer";
import { Tags } from "@/components/tags";
import { formatDate, getPost, getPosts } from "@/lib/writing";
import { SITE_URL, shareImage } from "@/lib/share";

// Only the posts that exist at build time get pages (required for the static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      url: `${SITE_URL}/writing/${post.slug}/`,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images: [shareImage] },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main id="main">
        <Page>
          <article className="pb-16 pt-8 md:pb-20 md:pt-12">
            <Link href="/writing" className="link inline-block py-1 text-[0.90625rem] text-muted">
              ← All writing
            </Link>

            <header className="mt-5 border-b border-line/15 pb-7">
              <h1 className="max-w-[34ch] font-serif text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.012em] md:text-[2.125rem]">
                {post.title}
              </h1>
              <p className="mt-2 text-[0.9375rem] text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
              </p>
              <Tags tags={post.tags} className="mt-1" />
            </header>

            <div className="prose prose-site mt-8 max-w-none">
              <Mdx source={post.body} />
            </div>
          </article>
        </Page>
      </main>
      <SiteFooter />
    </>
  );
}
