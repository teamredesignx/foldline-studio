"use client";
import { useState } from "react";

/** Draggable before/after of an invented small-business homepage. */
export default function BeforeAfter() {
  const [pos, setPos] = useState(52);

  return (
    <figure className="w-full">
      <div className="relative aspect-[4/5] w-full sm:aspect-[4/3] select-none overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-30px_rgba(17,32,27,0.45)]">
        {/* AFTER (full) */}
        <div className="absolute inset-0 bg-paper p-5 pt-12 sm:p-7 sm:pt-14">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold">Harbor &amp; Pine</span>
            <span className="flex gap-3 text-[10px] text-ink-soft sm:text-xs">
              <span>Care</span>
              <span>Team</span>
              <span>Visit</span>
            </span>
          </div>
          <p className="mt-5 font-display text-3xl font-semibold leading-[1.05] sm:mt-9 sm:text-4xl">
            Dental care that
            <br />
            feels <span className="text-flame">unhurried.</span>
          </p>
          <p className="mt-3 max-w-[16rem] text-xs text-ink-soft sm:text-sm">
            Book online in under a minute. Same-week appointments.
          </p>
          <span className="mt-4 inline-block rounded-full bg-flame px-4 py-2 text-xs font-medium text-white sm:text-sm">
            Book a visit
          </span>
          <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2 sm:bottom-7 sm:left-7 sm:right-7 sm:gap-3">
            {["bg-moss", "bg-sage", "bg-paper-deep"].map((c) => (
              <div key={c} className={`h-16 rounded-lg sm:h-20 ${c}`} />
            ))}
          </div>
        </div>

        {/* BEFORE (clipped) */}
        <div
          className="absolute inset-0 bg-[#e9e9e9] p-3 font-serif text-[#222]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          aria-hidden
        >
          <div className="bg-[#2a4d9b] px-2 py-1 text-center text-[11px] font-bold text-yellow-200 sm:text-sm">
            ~*~ WELCOME TO HARBOR AND PINE DENTAL!!! ~*~
          </div>
          <div className="mt-2 flex gap-1 text-[8px] sm:text-[11px]">
            {["HOME", "ABOUT US", "SERVICES", "STAFF", "LINKS", "CONTACT", "GUESTBOOK"].map((n) => (
              <span key={n} className="border border-[#999] bg-[#ccc] px-1 py-0.5">
                {n}
              </span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-[1fr_1.3fr] gap-3">
            <div className="h-20 bg-[#bbb] sm:h-28" />
            <div className="space-y-1 text-[8px] leading-tight sm:text-[11px]">
              <p className="font-bold text-red-700">CALL NOW!! OPEN MON-SAT *</p>
              <p>
                We offer cleanings, fillings, crowns, whitening, braces, implants, dentures, emergency, children,
                seniors and much more. Please read below for more info about all of our offers and terms.
              </p>
              <p className="text-blue-700 underline">Click here. Click here. Click here.</p>
            </div>
          </div>
          <p className="mt-3 text-center text-[8px] text-[#666] sm:text-[10px]">
            Best viewed in Internet Explorer · Visitors: 004127
          </p>
        </div>

        {/* handle */}
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-flame" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flame text-sm text-white shadow-lg">
            ↔
          </span>
        </div>
        <span className="label pointer-events-none absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[9px] text-paper">
          Before
        </span>
        <span className="label pointer-events-none absolute right-3 top-3 rounded-full bg-flame px-2.5 py-1 text-[9px] text-white">
          After
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare the old and the redesigned website"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="label mt-4 text-ink-soft">Drag to compare · invented client, sample redesign</figcaption>
    </figure>
  );
}
