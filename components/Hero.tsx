"use client";
import { motion, MotionConfig, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Compare from "./Compare";
import { rich } from "./rich";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Stamp() {
  const text = site.hero.stamp;
  return (
    <div className="relative h-32 w-32 md:h-40 md:w-40" aria-hidden>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0">
        <defs>
          <path id="ring" d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" />
        </defs>
        <text className="label fill-ink" fontSize="15" letterSpacing="3">
          <textPath href="#ring">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[26%] flex items-center justify-center rounded-full bg-accent font-display text-4xl text-white md:text-5xl">
        ↓
      </span>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const showCompare = site.sections.compare && site.compare;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="top" className="relative overflow-hidden px-5 pb-16 pt-36 md:px-10 md:pb-28 md:pt-48">
        {/* the fold: a soft diagonal crease behind the headline */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rotate-12 bg-gradient-to-br from-tint/70 via-tint/20 to-transparent md:h-[900px] md:w-[900px]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
        />
        <div className="relative mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="label mb-8 flex items-center gap-3 text-accent"
          >
            <span className="h-px w-8 bg-current" aria-hidden /> {site.hero.eyebrow}
          </motion.p>
          <h1 className="display text-[clamp(3.4rem,10.5vw,10.5rem)]">
            {site.hero.title.split("\n").map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}
                >
                  {rich(line)}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-12 grid items-end gap-10 md:mt-16 md:grid-cols-[1.2fr_auto_auto] md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
            >
              <p className="max-w-lg text-lg text-ink-soft md:text-xl">{site.hero.intro}</p>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
                <a
                  href={site.hero.primary.href}
                  className="rounded-full bg-accent px-5 py-4 text-center font-medium text-white transition hover:-translate-y-0.5 hover:bg-accent-deep sm:px-8"
                >
                  {site.hero.primary.label}
                </a>
                <a
                  href={site.hero.secondary.href}
                  className="rounded-full border border-ink/30 px-5 py-4 text-center font-medium transition hover:bg-ink hover:text-paper sm:px-8"
                >
                  {site.hero.secondary.label}
                </a>
              </div>
            </motion.div>
            <dl className="grid grid-cols-3 gap-6 border-t border-line pt-6 md:border-0 md:pt-0">
              {site.hero.facts.map(([v, l]) => (
                <div key={l}>
                  <dt className="display text-4xl md:text-5xl">{v}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{l}</dd>
                </div>
              ))}
            </dl>
            <div className="hidden md:block">
              <Stamp />
            </div>
          </div>
        </div>

        {/* the slider: folds flat as you scroll to it */}
        {showCompare && (
          <div ref={ref} className="relative mx-auto mt-20 max-w-5xl [perspective:1400px] md:mt-28">
            <motion.div style={{ rotateX: rotate, scale, transformOrigin: "50% 100%" }}>
              <Compare />
            </motion.div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
