"use client";
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { site } from "@/content/site";

const { label, title, intro } = site.testimonials;
const quotes = site.testimonials.items.map((t) => ({ q: t.quote, n: t.name, c: t.company }));

export default function Voices() {
  const [i, setI] = useState(0);
  const x = quotes[i];
  return (
    <MotionConfig reducedMotion="user">
      <section id="voices" className="px-5 py-24 md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <SectionHead label={label} title={title} intro={intro} />
          <Reveal>
            <div className="dogear rounded-l-[2rem] bg-paper-deep p-7 md:p-16" style={{ ["--fold" as string]: "64px", ["--fold-color" as string]: "var(--color-tint)" }}>
              <span className="display block text-9xl leading-[0.6] text-accent" aria-hidden>
                “
              </span>
              <div className="min-h-[15rem] md:min-h-[13rem]" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35 }}
                  >
                    <blockquote className="display max-w-4xl text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.05]">{x.q}</blockquote>
                    <figcaption className="mt-8 text-sm">
                      <span className="font-semibold">{x.n}</span>
                      <span className="text-ink-soft"> · {x.c}</span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
              <div className="mt-8 flex items-center gap-3" role="group" aria-label="Choose a testimonial">
                {quotes.map((_, k) => (
                  <button
                    key={k}
                    onClick={() => setI(k)}
                    aria-label={`Testimonial ${k + 1} of ${quotes.length}`}
                    aria-pressed={k === i}
                    className={`h-2.5 rounded-full transition-all duration-300 ${k === i ? "w-12 bg-accent" : "w-2.5 bg-ink/25 hover:bg-ink/50"}`}
                  />
                ))}
                <button
                  onClick={() => setI((i + 1) % quotes.length)}
                  className="label ml-auto rounded-full border border-ink/25 px-4 py-2 transition hover:bg-ink hover:text-paper"
                >
                  Next →
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
