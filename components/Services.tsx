import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { site } from "@/content/site";

const { label, title, intro } = site.services;
const services = site.services.items.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, "0"), t: s.title, d: s.text }));


function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-current/25 px-3 py-1 text-xs opacity-80">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={label} title={title} intro={intro} />

        {/* Phones: tap-to-open list */}
        <div className="border-t border-ink md:hidden">
          {services.map((s) => (
            <details key={s.n} name="services" className="group border-b border-line" open={s.n === "01"}>
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <span className="label w-7 text-accent">{s.n}</span>
                <span className="display flex-1 text-4xl">{s.t}</span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-xl transition group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white"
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

        {/* Tablet and desktop: big rows that fill with colour on hover */}
        <ol className="hidden border-t border-ink md:block">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.04}>
              <li className="group relative isolate grid cursor-default grid-cols-[5rem_1.1fr_1fr] items-center gap-8 overflow-hidden border-b border-line px-2 py-9 transition-colors duration-500 hover:text-white lg:grid-cols-[6rem_1.2fr_1fr_14rem] lg:px-4">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-y-100"
                />
                <span className="label text-accent transition-colors duration-500 group-hover:text-highlight">{s.n}</span>
                <h3 className="display text-5xl transition-transform duration-500 group-hover:translate-x-3 lg:text-6xl">{s.t}</h3>
                <p className="text-ink-soft transition-colors duration-500 group-hover:text-white/85">{s.d}</p>
                <div className="hidden justify-self-end lg:block">
                  <Tags tags={s.tags} />
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
