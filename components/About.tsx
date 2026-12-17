import Reveal from "./Reveal";

const stats = [
  ["7", "sample years in business"],
  ["120+", "sample sites launched"],
  ["14", "days to a first draft"],
  ["4.9/5", "sample client rating"],
];

export default function About() {
  return (
    <section id="about" className="bg-moss px-5 py-24 text-paper md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="label mb-4 text-sage">About the studio</p>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              A small team that likes <span className="text-flame">clear things.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg text-paper/75">
            <p>
              Foldline Studio is an invented design studio, created by Team Redesign as a sample project to show how a
              services website can feel calm, credible and easy to act on.
            </p>
            <p>
              The people, figures, clients and places on this page are placeholders. They are written for the demo and
              are not taken from any real business.
            </p>
          </Reveal>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-x-6 md:mt-20 md:grid-cols-4 md:gap-y-10 md:border-t md:border-paper/15 md:pt-12">
          {stats.map(([v, l]) => (
            <Reveal key={l} className="border-t border-paper/15 py-6 md:border-0 md:py-0">
              <dt className="font-display text-5xl font-semibold md:text-7xl">{v}</dt>
              <dd className="mt-2 text-sm text-paper/60">{l}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
