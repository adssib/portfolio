"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Heart, X } from "lucide-react";

import { asset } from "@/lib/asset";

type Photo = { src: string; alt: string; caption: string };

function Card({ p, className, style }: { p: Photo; className?: string; style?: React.CSSProperties }) {
  return (
    <figure
      style={style}
      className={`absolute inset-0 flex flex-col rounded-md bg-surface p-3 pb-0 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.6)] ring-1 ring-line/10 ${className ?? ""}`}
    >
      <img src={asset(p.src)} alt={p.alt} draggable={false} className="min-h-0 w-full flex-1 select-none rounded-sm object-cover" />
      <figcaption className="py-3 text-center font-hand text-2xl text-muted">{p.caption}</figcaption>
    </figure>
  );
}

/** Swipe through photos like a dating-app deck. The top card flies off in the
 *  direction you swipe and fades out completely; the next one is already waiting underneath. */
export function PhotoStack({ photos }: { photos: Photo[] }) {
  const [i, setI] = useState(0);
  const busy = useRef(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-18, 18]);
  const opacity = useTransform(x, [-420, -160, 0, 160, 420], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [30, 130], [0, 1]);
  const nopeOpacity = useTransform(x, [-130, -30], [1, 0]);

  // Once the new photo is in place, put the (now invisible) card back in the centre before it paints.
  useLayoutEffect(() => {
    x.set(0);
    busy.current = false;
  }, [i, x]);

  const go = (d: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    animate(x, d * 560, {
      duration: 0.4,
      ease: "easeIn",
      onComplete: () => setI((n) => (n + 1) % photos.length),
    });
  };

  const behind = [1, 2].filter((k) => k < photos.length).map((k) => photos[(i + k) % photos.length]);

  return (
    <div
      className="mx-auto w-full max-w-xs"
      tabIndex={0}
      role="group"
      aria-roledescription="photo deck"
      aria-label="Photos of Adib. Swipe or use the arrow keys."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <p className="font-hand mb-3 rotate-2 text-center text-2xl text-accent">swipe me ↔</p>
      <div className="relative aspect-[4/5.7]">
        {[...behind].reverse().map((p, k) => {
          const depth = behind.length - k; // 2 = farthest
          return (
            <Card
              key={p.src}
              p={p}
              className="pointer-events-none"
              style={{
                transform: `translateY(${depth * 10}px) scale(${1 - depth * 0.05}) rotate(${depth % 2 ? 2 : -2}deg)`,
                filter: `brightness(${1 - depth * 0.14})`,
              }}
            />
          );
        })}

        <motion.div
          className="absolute inset-0 z-10 cursor-grab touch-pan-y active:cursor-grabbing"
          style={{ x, rotate, opacity }}
          drag="x"
          dragMomentum={false}
          dragElastic={0.9}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 500) go(info.offset.x >= 0 ? 1 : -1);
            else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
          }}
        >
          <Card p={photos[i]} />
          <motion.span style={{ opacity: likeOpacity }} className="font-hand pointer-events-none absolute left-6 top-8 -rotate-12 rounded-md border-4 border-green px-3 text-4xl text-green">
            LIKE
          </motion.span>
          <motion.span style={{ opacity: nopeOpacity }} className="font-hand pointer-events-none absolute right-6 top-8 rotate-12 rounded-md border-4 border-[#e5534b] px-3 text-4xl text-[#e5534b]">
            NOPE
          </motion.span>
        </motion.div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button onClick={() => go(-1)} aria-label="Nope, next photo" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e5534b]/50 text-[#e5534b] transition-transform hover:scale-110 active:scale-95">
          <X className="h-5 w-5" aria-hidden />
        </button>
        <span className="text-sm tabular-nums text-muted">
          {i + 1} / {photos.length}
        </span>
        <button onClick={() => go(1)} aria-label="Like, next photo" className="flex h-12 w-12 items-center justify-center rounded-full border border-green/60 text-green transition-transform hover:scale-110 active:scale-95">
          <Heart className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
