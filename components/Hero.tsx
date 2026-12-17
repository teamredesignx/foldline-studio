"use client";
import { motion } from "motion/react";
import BeforeAfter from "./BeforeAfter";

const ease = [0.22, 1, 0.36, 1] as const;

const facts = [
  ["2 wks", "typical first draft"],
  ["98", "sample speed score"],
  ["100%", "plain English"],
];

export default function Hero() {
  return (
    <section id="top" className="relative px-5 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="label mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-flame" /> Web design studio · Sample project
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.98] tracking-tight"
          >
            Websites worth <br className="hidden sm:block" />a <span className="text-flame">second look.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-7 max-w-lg text-lg text-ink-soft md:text-xl"
          >
            Foldline is an invented studio that turns tired, cluttered business sites into clear, fast pages that earn
            enquiries. Plain words, honest timelines, no jargon.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a href="#work" className="rounded-full bg-flame px-5 py-3.5 text-center font-medium text-white transition hover:bg-flame-deep sm:px-7">
              See sample work
            </a>
            <a
              href="#process"
              className="rounded-full border border-ink/25 px-5 py-3.5 text-center font-medium transition hover:bg-ink hover:text-paper sm:px-7"
            >
              How we work
            </a>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6"
          >
            {facts.map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-semibold">{v}</dt>
                <dd className="mt-1 text-sm text-ink-soft">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <BeforeAfter />
        </motion.div>
      </div>
    </section>
  );
}
