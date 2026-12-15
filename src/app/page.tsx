import Link from "next/link";

import about from "@/content/about.json";
import contact from "@/content/contact.json";
import profile from "@/content/profile.json";
import { CopyEmail } from "@/components/copy-email";
import { Nav } from "@/components/nav";
import { Page, Row } from "@/components/row";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/asset";
import { getPosts } from "@/lib/writing";
import { projects, sideProjects } from "@/lib/work";

function monthYear(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}

export default function Home() {
  const posts = getPosts();
  return (
    <>
      <Nav />
      <main id="main">
        <Page>
          {/* On phones the photo sits beside the headline only, and the text below uses the full width. */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 pb-10 pt-10 md:gap-x-14 md:pb-14 md:pt-[4.5rem]">
            <h1 className="max-w-[18ch] font-serif text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.012em] md:text-[2.125rem]">
              {profile.tagline}
            </h1>
            {/* The source photo is a wide shot; this window crops it to the face. */}
            <div className="h-[5.625rem] w-[4.5rem] overflow-hidden rounded-[3px] md:row-span-2 md:h-[7.5rem] md:w-24">
              <img
                src={asset(profile.photo.src)}
                alt={profile.photo.alt}
                width={150}
                height={188}
                className="-ml-[34.4%] -mt-[25%] block h-auto w-[156.25%] max-w-none"
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="mt-4 max-w-[54ch] md:mt-3.5">
                I&apos;m an AI developer in Canada, currently the founding AI engineer at{" "}
                <a href="https://knolt.ca" target="_blank" rel="noopener noreferrer" className="link">
                  Knolt
                </a>
                . Before that I worked on agents at Xsolla and on test automation at Ericsson.
              </p>
              <p className="pill mt-4">Open to new-grad roles</p>
            </div>
          </div>

          <Row id="work" label="Work">
            <ul className="grid gap-[1.125rem]">
              {projects.map((p) => (
                <li key={p.slug} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-0.5">
                  <h3 className="font-semibold">
                    <Link href={`/work/${p.slug}`} className="link">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="pt-0.5 text-sm text-muted">
                    {p.org} · {p.year}
                  </p>
                  <p className="col-span-2 max-w-[56ch] text-[0.96875rem] text-soft">{p.summary}</p>
                </li>
              ))}
            </ul>
          </Row>

          <Row id="experience" label="Experience">
            <ul className="grid gap-2">
              {about.roles.map((r) => (
                <li key={r.org}>
                  <details className="group">
                    <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-x-5 py-1 md:py-0 md:grid-cols-[11.875rem_minmax(0,1fr)_auto]">
                      <span className="font-semibold decoration-line/30 underline-offset-[3px] group-hover:underline">{r.org}</span>
                      <span className="order-3 col-span-2 text-soft md:order-none md:col-span-1">{r.role}</span>
                      <span className="pt-0.5 text-sm text-muted">
                        {r.period}
                        <span aria-hidden className="ml-3 inline-block w-2 text-center group-open:hidden">+</span>
                        <span aria-hidden className="ml-3 hidden w-2 text-center group-open:inline-block">−</span>
                      </span>
                    </summary>
                    <div className="max-w-[58ch] pb-4 pt-2 text-[0.96875rem] text-soft md:ml-[11.875rem] md:pl-5">
                      <p>{r.context}</p>
                      <ul className="mt-2 grid gap-1.5">
                        {r.did.map((d) => (
                          <li key={d} className="relative pl-4 before:absolute before:left-0 before:text-muted before:content-['–']">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </Row>

          {posts.length > 0 && (
            <Row id="writing" label="Writing">
              <ul className="grid gap-3">
                {posts.map((p) => (
                  <li key={p.slug} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-5">
                    <h3 className="font-semibold">
                      <Link href={`/writing/${p.slug}`} className="link">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="pt-0.5 text-sm text-muted">
                      <time dateTime={p.date}>{monthYear(p.date)}</time>
                    </p>
                  </li>
                ))}
              </ul>
            </Row>
          )}

          <Row id="side-projects" label="Side projects">
            <ul className="grid gap-[1.125rem]">
              {sideProjects.map((p) => (
                <li key={p.name}>
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="max-w-[56ch] text-[0.96875rem] text-soft">{p.text}</p>
                  <p className="mt-1 flex flex-wrap gap-x-5 text-[0.96875rem]">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                        {l.label}
                      </a>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </Row>

          <Row id="education" label="Education">
            <ul className="grid gap-1">
              {about.education.map((e, i) => (
                <li key={e} className={i === 0 ? "font-semibold" : "text-[0.96875rem] text-soft"}>
                  {e}
                </li>
              ))}
            </ul>
          </Row>

          <Row id="contact" label="Contact">
            <p className="max-w-[56ch]">{contact.text}</p>
            <p className="mt-4">
              <a href={`mailto:${profile.email}`} className="link font-semibold">
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </p>
            <ul className="mt-5 grid max-w-sm gap-2.5 md:gap-1.5">
              {contact.rows.map((r) => (
                <li key={r.label} className="grid grid-cols-[7rem_minmax(0,1fr)]">
                  <span className="text-soft">{r.label}</span>
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="link justify-self-start">
                    {r.value}
                  </a>
                </li>
              ))}
              <li className="grid grid-cols-[7rem_minmax(0,1fr)]">
                <span className="text-soft">CV</span>
                <a href={asset(profile.cv)} target="_blank" rel="noopener noreferrer" className="link justify-self-start">
                  CV.pdf
                </a>
              </li>
            </ul>
          </Row>
        </Page>
      </main>
      <SiteFooter />
    </>
  );
}
