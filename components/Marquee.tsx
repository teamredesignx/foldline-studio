import { site } from "@/content/site";

export default function Marquee() {
  const { items, label } = site.marquee;
  const row = [...items, ...items];
  return (
    <div className="-rotate-1 overflow-hidden bg-accent py-6 text-white" aria-label={label}>
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-4xl italic md:text-5xl">
            {s}
            <span className="text-highlight not-italic" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
