"use client";
import { useState } from "react";

const links = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["About", "#about"],
  ["FAQ", "#faq"],
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight">
      <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden>
        <rect width="64" height="64" rx="14" fill={light ? "#f4f1ea" : "#11201b"} />
        <path d="M18 14h28v10H30v8h14v10H30v10H18z" fill={light ? "#11201b" : "#f4f1ea"} />
        <path d="M46 14v10H34z" fill="#e8481c" />
      </svg>
      Foldline
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#top" aria-label="Foldline Studio, home">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden gap-9 text-[0.95rem] text-ink-soft md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="transition hover:text-ink">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-flame"
          >
            Book a call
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
          className="fixed inset-x-0 z-40 bottom-0 top-16 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-8 pt-6 md:hidden"
        >
          <div>
            {links.map(([l, h], i) => (
              <a
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line py-5 font-display text-4xl font-semibold"
              >
                <span className="label w-6 text-flame-deep">{String(i + 1).padStart(2, "0")}</span>
                {l}
              </a>
            ))}
          </div>
          <div>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-flame py-4 text-center font-semibold text-white"
            >
              Book a call
            </a>
            <p className="label mt-5 text-center text-ink-soft">Sample project by Team Redesign</p>
          </div>
        </nav>
      )}
    </>
  );
}
