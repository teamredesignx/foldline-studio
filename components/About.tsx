import Reveal from "./Reveal";
import { rich } from "./rich";
import { site } from "@/content/site";

const { label, title, paragraphs, stats } = site.about;

export default function About() {
  return (
    <section id="about" className="on-dark relative overflow-hidden bg-accent px-5 py-24 text-white md:px-10 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 h-[520px] w-[520px] bg-gradient-to-tr from-white/15 to-transparent"
        style={{ clipPath: "polygon(0 100%, 0 0, 100% 100%)" }}
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-20">
          <Reveal>
            <p className="label mb-5 flex items-center gap-3 text-tint">
              <span className="h-px w-8 bg-current" aria-hidden /> {label}
            </p>
            <h2 className="display text-[clamp(2.8rem,7vw,6rem)]">
              {rich(title)}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg text-white/75 md:pt-14">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-x-6 md:mt-24 md:grid-cols-4 md:border-t md:border-white/25 md:pt-12">
          {stats.map(([v, l]) => (
            <Reveal key={l} className="border-t border-white/25 py-6 md:border-0 md:py-0">
              <dt className="display text-7xl md:text-8xl">{v}</dt>
              <dd className="mt-2 text-sm text-white/65">{l}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
