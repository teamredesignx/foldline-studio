import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const faqs = [
  ["How long does a redesign take?", "In this sample, most small-business sites go from kickoff to launch in four to six weeks, with a first draft in two."],
  ["Do I need to know anything technical?", "No. We explain things in plain words and handle hosting, redirects and the technical switch-over for you."],
  ["Can my team edit the site afterwards?", "Yes. Text, photos and prices are editable without code. Bigger changes are covered by a simple care plan."],
  ["What does it cost?", "These are sample figures only. A typical sample project would be quoted as a fixed price after a short call."],
  ["Is Foldline a real studio?", "No. Foldline is a fictitious studio made by Team Redesign as a portfolio sample. Nothing here is an offer of services."],
];

export default function Faq() {
  return (
    <section id="faq" className="bg-paper-deep px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead
          label="Questions"
          title={
            <>
              Good to <span className="text-flame">know.</span>
            </>
          }
        />
        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="text-2xl text-flame transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-xl text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
