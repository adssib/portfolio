"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

import profile from "@/content/profile.json";
import { asset } from "@/lib/asset";
import { Em } from "@/components/section";
import { CHALLENGE_URL, useLichess, useLocalTime } from "@/components/live";

function greetingFor(h: number) {
  if (h < 5) return "Still up? Hi";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [greet, setGreet] = useState("Hello");
  const time = useLocalTime();
  const chess = useLichess();
  useEffect(() => setGreet(greetingFor(new Date().getHours())), []);

  const awake = time ? time.hour >= 7 : true;

  return (
    <>
      <section
        ref={ref}
        id="top"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
        className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      >
        <img
          src={asset(profile.heroPhoto.src)}
          alt=""
          aria-hidden
          fetchPriority="high"
          className="surface hero-photo absolute inset-0 -z-10 h-full w-full object-cover object-[center_45%]"
        />
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 -z-10" />

        <div className="mx-auto flex w-full max-w-page flex-1 flex-col items-center justify-center px-5 pb-8 pt-32 text-center md:px-8 xl:px-12">
          <div className="rise flex items-center gap-3">
            <img
              src={asset(profile.photo.src)}
              alt={profile.photo.alt}
              className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-accent/60"
            />
            <p className="font-hand -rotate-2 text-[1.9rem] leading-none text-accent">{greet}, I&apos;m</p>
          </div>

          <h1
            className="rise mt-3 font-serif text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.03em]"
            style={{ animationDelay: "0.1s" }}
          >
            <Em text={profile.title} />
          </h1>
          <p
            className="rise mx-auto mt-6 max-w-[24ch] font-serif text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.12]"
            style={{ animationDelay: "0.25s" }}
          >
            {profile.tagline}
          </p>

          <div className="rise mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: "0.4s" }}>
            <a href="#contact" className="btn-primary px-7 py-3">
              Say hi
            </a>
            <a href="#work" className="btn-ghost bg-bg/30 px-7 py-3 backdrop-blur">
              See what I built
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>

        {/* Right now: the human bit. Local time, what I'm on, and a live chess rating. */}
        <div className="rise mx-auto mb-8 grid w-full max-w-page gap-3 px-5 md:grid-cols-3 md:px-8 xl:px-12" style={{ animationDelay: "0.6s" }}>
          <div className="glass rounded-2xl p-4 text-left">
            <p className="eyebrow">Local time</p>
            <p className="mt-2 flex items-center gap-2 font-serif text-2xl leading-none">
              <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${awake ? "bg-green animate-pulse" : "bg-muted"}`} />
              {time ? time.label : "—"}
              <span className="font-sans text-sm text-muted">Canada</span>
            </p>
            <p className="mt-2 text-sm text-muted">{awake ? "Awake. I answer email fast." : "Probably asleep. I'll reply in the morning."}</p>
          </div>

          <div className="glass rounded-2xl p-4 text-left">
            <p className="eyebrow">Right now</p>
            <p className="mt-2 text-[0.98rem] leading-snug">{profile.now}</p>
          </div>

          <a href={CHALLENGE_URL} target="_blank" rel="noopener noreferrer" className="glass group rounded-2xl p-4 text-left transition-colors hover:border-accent/50">
            <p className="eyebrow">Chess</p>
            <p className="mt-2 flex items-baseline gap-2 font-serif text-2xl leading-none">
              <span aria-hidden>♟</span>
              2000 peak
              {chess.online && (
                <span className="inline-flex items-center gap-1.5 font-sans text-sm text-green">
                  <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-green" />
                  online
                </span>
              )}
            </p>
            <p className="mt-2 text-sm text-muted group-hover:text-ink">
              {chess.online ? "I'm on Lichess right now. Challenge me." : "Come find me on Lichess."}
            </p>
          </a>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line/10 py-4" aria-label="Highlights">
        <ul className="marquee flex w-max whitespace-nowrap">
          {[...profile.marquee, ...profile.marquee].map((item, i) => (
            <li key={i} aria-hidden={i >= profile.marquee.length} className="px-8 text-xs font-medium uppercase tracking-[0.2em] text-muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
