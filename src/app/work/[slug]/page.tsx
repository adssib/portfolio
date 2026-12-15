import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Nav } from "@/components/nav";
import { Page, Row } from "@/components/row";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/asset";
import { SITE_URL, shareImage } from "@/lib/share";
import { getProject, projects } from "@/lib/work";

// Only the projects in projects.json get pages (required for the static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    openGraph: { type: "article", url: `${SITE_URL}/work/${p.slug}/`, title: p.name, description: p.summary, images: [shareImage] },
    twitter: { card: "summary_large_image", title: p.name, description: p.summary, images: [shareImage] },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <>
      <Nav />
      <main id="main">
        <Page>
          <div className="pb-10 pt-8 md:pt-12">
            <Link href="/#work" className="link inline-block py-1 text-[0.90625rem] text-muted">
              ← All work
            </Link>
            <h1 className="mt-5 font-serif text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.012em] md:text-[2.125rem]">{p.name}</h1>
            <p className="mt-1.5 text-[0.9375rem] text-muted">{p.meta}</p>
            <p className="mt-3.5 max-w-[54ch]">{p.text}</p>

            {p.image.src && (
              <figure className="mt-8">
                {p.image.fit === "contain" ? (
                  // Charts are drawn for a white background
                  <div className="max-w-[30rem] rounded-[3px] bg-white p-2 ring-1 ring-line/15">
                    <img src={asset(p.image.src)} alt={p.image.alt} loading="lazy" className="h-auto w-full" />
                  </div>
                ) : (
                  <img
                    src={asset(p.image.src)}
                    alt={p.image.alt}
                    loading="lazy"
                    className="aspect-[42/25] w-full max-w-[26.25rem] rounded-[3px] object-cover"
                  />
                )}
                {p.image.caption && <figcaption className="mt-2 text-[0.84375rem] text-muted">{p.image.caption}</figcaption>}
              </figure>
            )}
          </div>

          {p.did.length > 0 && (
            <Row label="What I did">
              <ul className="grid max-w-[58ch] gap-3">
                {p.did.map((d) => (
                  <li key={d} className="relative pl-[1.125rem] before:absolute before:left-0 before:text-muted before:content-['–']">
                    {d}
                  </li>
                ))}
              </ul>
            </Row>
          )}

          {p.workedWith && (
            <Row label="Worked with">
              <p className="text-soft">{p.workedWith}</p>
            </Row>
          )}

          {p.links.length > 0 && (
            <Row label="Links">
              <p className="flex flex-wrap gap-x-6 gap-y-1">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                    {l.label}
                  </a>
                ))}
              </p>
            </Row>
          )}

          <Row label="Next">
            <p>
              <Link href={`/work/${next.slug}`} className="link font-semibold">
                {next.name}
              </Link>
            </p>
            <p className="max-w-[56ch] text-[0.96875rem] text-soft">{next.summary}</p>
          </Row>
        </Page>
      </main>
      <SiteFooter />
    </>
  );
}
