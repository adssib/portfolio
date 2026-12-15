import Link from "next/link";

import profile from "@/content/profile.json";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-page px-5">
      <div className="flex flex-wrap justify-between gap-3 border-t border-line/15 pb-6 pt-5 text-[0.84375rem] text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <Link href="/analytics-preferences" className="link">
          Analytics preferences
        </Link>
      </div>
    </footer>
  );
}
