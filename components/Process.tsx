import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const steps = [
  { n: "1", t: "Look", d: "We review your current site and what visitors actually do on it, then tell you what to keep, fix and drop." },
  { n: "2", t: "Sketch", d: "Simple page layouts and real wording first, so you can judge the idea before any polish is spent." },
  { n: "3", t: "Build", d: "We design and build in the open. You see a live preview link from the first week, not a big reveal." },
  { n: "4", t: "Launch & look after", d: "We handle the switch-over, redirects and checks, then stay on hand with a simple care plan." },
];

export default function Process() {
  return (
    <section id="process" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          label="How it works"
          title={
            <>
              Four steps. <span className="text-flame">No surprises.</span>
            </>
          }
        />
        {/* Phones: vertical timeline. Desktop: four cards. */}
        <ol className="relative md:grid md:grid-cols-4 md:gap-6">
          <span className="absolute bottom-6 left-[21px] top-6 w-px bg-line md:hidden" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.n} className="relative pb-10 pl-16 last:pb-0 md:h-full md:pb-0 md:pl-0">
              <Reveal delay={i * 0.06} className="md:h-full md:rounded-3xl md:border md:border-line md:p-7">
                <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-moss font-display text-lg font-semibold text-paper md:static">
                  {s.n}
                </span>
                <h3 className="font-display text-2xl font-semibold md:mt-6">{s.t}</h3>
                <p className="mt-2 text-ink-soft md:mt-3">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
