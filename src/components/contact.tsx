"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import contact from "@/content/contact.json";
import profile from "@/content/profile.json";
import { asset } from "@/lib/asset";
import { Heading } from "@/components/section";
import { cn } from "@/lib/utils";

export function Contact() {
  const [intent, setIntent] = useState(contact.intents[3]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const body = `${msg || "Hi Adib,"}${name ? `\n\n${name}` : ""}`;
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(intent.subject)}&body=${encodeURIComponent(body)}`;

  return (
    <footer id="contact" className="-scroll-mt-14 md:-scroll-mt-[5.5rem]">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 xl:px-12 md:py-28">
        <div>
          <Heading eyebrow={contact.eyebrow} title={contact.title} />
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted">{contact.text}</p>

          <p className="font-hand mt-10 -rotate-1 text-3xl text-accent">{contact.prompt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {contact.intents.map((it) => (
              <button
                key={it.id}
                onClick={() => setIntent(it)}
                aria-pressed={intent.id === it.id}
                className={cn(
                  "rounded-full border px-4 py-2 text-[0.95rem] transition-colors",
                  intent.id === it.id ? "border-accent bg-accent text-on-accent" : "border-line/20 text-muted hover:border-line/45 hover:text-ink"
                )}
              >
                {it.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-3">
            <label className="sr-only" htmlFor="c-name">Your name</label>
            <input
              id="c-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name (optional)"
              className="rounded-xl border border-line/20 bg-surface/50 px-4 py-3 outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
            />
            <label className="sr-only" htmlFor="c-msg">Your message</label>
            <textarea
              id="c-msg"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              rows={4}
              placeholder={intent.hint}
              className="resize-none rounded-xl border border-line/20 bg-surface/50 px-4 py-3 outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a href={href} className="btn-primary px-7 py-3">
              Open in my email app
            </a>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(profile.email).then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                });
              }}
              className="btn-ghost px-5 py-3"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? "Copied" : profile.email}
            </button>
            <a href={asset(profile.cv)} target="_blank" rel="noopener noreferrer" className="btn-ghost px-7 py-3">
              {contact.cv}
            </a>
          </div>
        </div>

        <ul className="self-center border-t border-line/10">
          {contact.rows.map((r) => (
            <li key={r.label} className="border-b border-line/10">
              <a
                href={r.href}
                target={r.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5"
              >
                <span className="eyebrow">{r.label}</span>
                <span className="truncate transition-colors group-hover:text-accent">{r.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 border-t border-line/10 px-5 py-8 md:px-8 xl:px-12">
        <span className="font-serif text-xl">
          {profile.short}
          <span className="text-accent">.</span>
        </span>
        <span className="font-hand text-2xl text-muted">you scrolled all the way down. thank you.</span>
        <span className="text-sm text-muted">
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/analytics-preferences/`} className="link mr-4">Analytics</a>© {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
