"use client";
import Image from "next/image";
import { useState } from "react";
import { asset } from "./rich";
import { site } from "@/content/site";

/** Draggable before/after slider. Images and labels come from content/site.ts. */
export default function Compare() {
  const c = site.compare;
  const [pos, setPos] = useState(52);
  if (!c) return null;

  return (
    <figure className="w-full">
      <div className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-3xl border border-ink/15 bg-white shadow-[0_50px_100px_-40px_rgba(20,18,15,0.55)] sm:aspect-[16/9]">
        <Image src={asset(c.after.src)} alt="" fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" priority />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
          <Image src={asset(c.before.src)} alt="" fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" priority />
        </div>

        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-sm text-white shadow-lg ring-4 ring-white">
            ↔
          </span>
        </div>
        <span className="label pointer-events-none absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[9px] text-paper">
          {c.before.label}
        </span>
        <span className="label pointer-events-none absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[9px] text-white">
          {c.after.label}
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={c.alt}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="label mt-5 text-center text-ink-soft">{c.caption}</figcaption>
    </figure>
  );
}
