"use client";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { site } from "@/content/site";

const { label, title } = site.process;
const steps = site.process.steps.map((s, i) => ({ n: String(i + 1), t: s.title, d: s.text }));

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <MotionConfig reducedMotion="user">
      <section id="process" className="bg-paper-deep px-5 py-24 md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <SectionHead label={label} title={title} />
          <ol ref={ref} className="relative md:grid md:grid-cols-4 md:gap-8">
            {/* the line that draws itself as you scroll: down the side on phones, across the top on desktop */}
            <span className="absolute bottom-3 left-[21px] top-3 w-px bg-line md:hidden" aria-hidden />
            <motion.span
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute bottom-3 left-[21px] top-3 w-px origin-top bg-accent md:hidden"
            />
            <span className="absolute left-0 right-0 top-[22px] hidden h-px bg-line md:block" aria-hidden />
            <motion.span
              aria-hidden
              style={{ scaleX: progress }}
              className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-accent md:block"
            />
            {steps.map((s, i) => (
              <li key={s.n} className="relative pb-12 pl-16 last:pb-0 md:pb-0 md:pl-0">
                <Reveal delay={i * 0.06}>
                  <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-accent font-display text-2xl text-white ring-8 ring-paper-deep md:static">
                    {s.n}
                  </span>
                  <h3 className="display mt-1 text-4xl md:mt-10 md:text-5xl">{s.t}</h3>
                  <p className="mt-3 text-ink-soft md:mt-4">{s.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
