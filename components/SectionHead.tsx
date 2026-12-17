import Reveal from "./Reveal";

export default function SectionHead({ label, title, intro }: { label: string; title: React.ReactNode; intro?: string }) {
  return (
    <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
      <div>
        <p className="label mb-4 text-flame-deep">{label}</p>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
      </div>
      {intro && <p className="max-w-md text-lg text-ink-soft md:justify-self-end">{intro}</p>}
    </Reveal>
  );
}
