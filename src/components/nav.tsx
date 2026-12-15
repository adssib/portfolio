import Link from "next/link";

import profile from "@/content/profile.json";
import { asset } from "@/lib/asset";
import { getPosts } from "@/lib/writing";

export function Nav() {
  // Writing only appears once there is something to read.
  const hasPosts = getPosts().length > 0;
  return (
    <header className="mx-auto w-full max-w-page px-5 pt-6 md:pt-9">
      <nav className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0">
        <Link href="/" className="font-serif text-[1.0625rem] font-semibold">
          {profile.name}
        </Link>
        <ul className="flex flex-wrap gap-x-6 text-[0.90625rem] text-muted">
          <li>
            <Link href="/#work" className="inline-block py-1.5 transition-colors hover:text-ink">Work</Link>
          </li>
          <li>
            <Link href="/#experience" className="inline-block py-1.5 transition-colors hover:text-ink">Experience</Link>
          </li>
          {hasPosts && (
            <li>
              <Link href="/writing" className="inline-block py-1.5 transition-colors hover:text-ink">Writing</Link>
            </li>
          )}
          <li>
            <a href={asset(profile.cv)} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 transition-colors hover:text-ink">
              CV
            </a>
          </li>
          <li>
            <Link href="/#contact" className="inline-block py-1.5 transition-colors hover:text-ink">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
