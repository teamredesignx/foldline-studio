import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { site } from "@/content/site";

const { label, title, items: faqs } = site.faq;

export default function Faq() {
  return (
    <section id="faq" className="bg-paper-deep px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead label={label} title={title} />
        </div>
        <Reveal>
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-7">
                <summary className="display flex cursor-pointer list-none items-center justify-between gap-6 text-3xl transition-colors hover:text-accent md:text-4xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/25 font-sans text-xl transition group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-xl text-lg text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
