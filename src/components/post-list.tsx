import Link from "next/link";

import { Row } from "@/components/row";
import { Tags } from "@/components/tags";
import { type PostMeta } from "@/lib/writing";

function shortDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

/** Posts grouped by year, one labelled row per year. */
export function PostList({ posts }: { posts: PostMeta[] }) {
  const years = Array.from(new Set(posts.map((p) => p.date.slice(0, 4))));
  return (
    <>
      {years.map((year) => (
        <Row key={year} label={year}>
          <ul className="grid gap-7">
            {posts
              .filter((p) => p.date.startsWith(year))
              .map((p) => (
                <li key={p.slug} className="grid gap-x-5 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <h3 className="font-serif text-[1.1875rem] font-semibold leading-snug">
                    <Link href={`/writing/${p.slug}`} className="link">
                      {p.title}
                    </Link>
                    {p.draft && <span className="label ml-3 align-middle">Draft</span>}
                  </h3>
                  <p className="text-sm text-muted sm:pt-1">
                    <time dateTime={p.date}>{shortDate(p.date)}</time> · {p.minutes} min
                  </p>
                  <p className="max-w-[56ch] text-[0.96875rem] text-soft sm:col-span-2">{p.summary}</p>
                  <Tags tags={p.tags} className="sm:col-span-2" />
                </li>
              ))}
          </ul>
        </Row>
      ))}
    </>
  );
}
