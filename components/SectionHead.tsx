import Reveal from "./Reveal";
import { rich } from "./rich";

export default function SectionHead({
  label,
  title,
  intro,
  dark = false,
}: {
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1.3fr_1fr] md:items-end">
      <div>
        <p className={`label mb-5 flex items-center gap-3 ${dark ? "text-tint" : "text-accent"}`}>
          <span className="h-px w-8 bg-current" aria-hidden /> {label}
        </p>
        <h2 className={`display text-[clamp(2.8rem,7vw,6rem)] ${dark ? "on-dark" : ""}`}>{rich(title)}</h2>
      </div>
      {intro && <p className={`max-w-md text-lg md:justify-self-end ${dark ? "text-paper/65" : "text-ink-soft"}`}>{intro}</p>}
    </Reveal>
  );
}
