import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const services = [
  { n: "01", t: "Website redesign", d: "Keep what works, fix what does not. Clear structure, readable copy, a design that fits the business.", tags: ["Audit", "Layout", "Copy"] },
  { n: "02", t: "New website builds", d: "Fast, responsive sites on a modern stack, with pages your team can update without calling us.", tags: ["Next.js", "CMS", "Accessibility"] },
  { n: "03", t: "UX & conversion", d: "Find where visitors drop off and make the next step obvious, from the menu to the booking form.", tags: ["Research", "Prototypes", "Testing"] },
  { n: "04", t: "Branding refresh", d: "Logo, colours and type tidied into a small kit so everything you publish looks like one business.", tags: ["Identity", "Guidelines"] },
  { n: "05", t: "Local search & speed", d: "Technical clean-up and sensible content so people nearby can find you, on any phone.", tags: ["SEO", "Core Web Vitals"] },
  { n: "06", t: "Care plans", d: "Hosting, updates and small changes for a fixed monthly fee. A named person who answers.", tags: ["Hosting", "Updates", "Support"] },
];

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  return (
    <section id="services" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          label="What we do"
          title={
            <>
              Six services, <span className="text-flame">one tidy team.</span>
            </>
          }
          intro="All sample copy for a fictitious studio, written to show how a service page can stay clear and scannable."
        />

        {/* Phones: numbered, tap-to-open list */}
        <div className="border-t border-ink md:hidden">
          {services.map((s) => (
            <details key={s.n} name="services" className="group border-b border-line" open={s.n === "01"}>
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <span className="label w-7 text-flame-deep">{s.n}</span>
                <span className="flex-1 font-display text-[1.65rem] font-semibold leading-tight">{s.t}</span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-xl transition group-open:rotate-45 group-open:border-flame group-open:bg-flame group-open:text-white"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <div className="space-y-5 pb-7 pl-11 pr-2">
                <p className="text-ink-soft">{s.d}</p>
                <Tags tags={s.tags} />
              </div>
            </details>
          ))}
        </div>

        {/* Tablet and desktop: card grid */}
        <div className="hidden gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.n}
              delay={(i % 3) * 0.08}
              className="flex flex-col justify-between bg-paper p-8 transition hover:bg-paper-deep md:min-h-[300px]"
            >
              <div>
                <span className="label text-flame-deep">{s.n}</span>
                <h3 className="mt-5 font-display text-2xl font-semibold md:text-3xl">{s.t}</h3>
                <p className="mt-3 text-ink-soft">{s.d}</p>
              </div>
              <div className="mt-8">
                <Tags tags={s.tags} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
