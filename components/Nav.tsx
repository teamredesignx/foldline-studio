"use client";
import { useState } from "react";
import { site } from "@/content/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 font-display text-[1.7rem] leading-none tracking-tight">
      <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden>
        <rect width="64" height="64" rx="14" className={light ? "fill-paper" : "fill-ink"} />
        <path d="M18 14h28v10H30v8h14v10H30v10H18z" className={light ? "fill-ink" : "fill-paper"} />
        <path d="M46 14v10H34z" className="fill-highlight" />
      </svg>
      {site.name}
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-ink/10 bg-paper/80 pl-5 pr-2 shadow-[0_10px_40px_-18px_rgba(20,18,15,0.35)] backdrop-blur-xl">
          <a href="#top" aria-label={`${site.name}, home`}>
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden gap-8 text-[0.92rem] text-ink-soft md:flex">
            {site.nav.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-accent">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={site.cta.href}
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent"
            >
              {site.cta.label}
            </a>
            <button
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            >
              <span className="text-xl leading-none">{open ? "×" : "≡"}</span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav
          aria-label="Mobile"
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-8 pt-28 text-paper md:hidden"
        >
          <div>
            {site.nav.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-paper/15 py-4 font-display text-6xl"
              >
                <span className="label w-6 text-highlight">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={site.cta.href}
            onClick={() => setOpen(false)}
            className="block rounded-full bg-accent py-4 text-center font-semibold text-white"
          >
            {site.cta.label}
          </a>
        </nav>
      )}
    </>
  );
}
