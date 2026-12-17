import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const quotes = [
  { q: "We stopped getting phone calls asking where to find our prices. The new site simply answers it.", n: "Practice manager", c: "Harbor & Pine Dental (sample)" },
  { q: "The first draft arrived before I had finished explaining what I wanted. It was uncomfortably close.", n: "Owner", c: "Juniper Table (sample)" },
  { q: "Plain language, weekly previews and no invoice surprises. That alone made it different.", n: "Operations lead", c: "Northgate Freight (sample)" },
];

export default function Voices() {
  return (
    <section id="voices" className="py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="px-5 md:px-0">
          <SectionHead
            label="Kind words"
            title={
              <>
                What sample clients <span className="text-flame">say.</span>
              </>
            }
            intro="Invented quotes from invented people, written to show how testimonials can sit on the page."
          />
        </div>
        {/* Phones: swipeable. Desktop: three columns. */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {quotes.map((x, i) => (
            <Reveal key={x.c} delay={i * 0.08} className="w-[86%] shrink-0 snap-start md:w-auto">
              <figure className="flex h-full flex-col justify-between rounded-3xl bg-paper-deep p-7 md:p-8">
                <span className="font-display text-6xl leading-none text-flame md:hidden" aria-hidden>
                  “
                </span>
                <blockquote className="font-display text-[1.45rem] font-medium leading-snug md:text-2xl">
                  <span className="hidden md:inline">“</span>
                  {x.q}
                  <span className="hidden md:inline">”</span>
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5 text-sm">
                  <span className="font-semibold">{x.n}</span>
                  <span className="block text-ink-soft">{x.c}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
