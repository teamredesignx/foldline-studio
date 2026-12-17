import Image from "next/image";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const work = [
  { t: "Harbor & Pine Dental", k: "Redesign · Booking", r: "+64% online bookings", img: "harbor-pine-dental" },
  { t: "Northgate Freight", k: "New build · Quote tool", r: "Quote time cut to 2 min", img: "northgate-freight" },
  { t: "Juniper Table", k: "Redesign · Menus", r: "3× mobile reservations", img: "juniper-table" },
  { t: "Atlas Legal", k: "Branding · Website", r: "Clearer practice areas", img: "atlas-legal" },
  { t: "Meridian Physio", k: "Redesign · Local search", r: "Page speed 41 → 96", img: "meridian-physio" },
  { t: "Copperleaf Coffee", k: "New build · Shop", r: "Repeat orders up 38%", img: "copperleaf-coffee" },
];

export default function Work() {
  return (
    <section id="work" className="bg-paper-deep py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="px-5 md:px-0">
          <SectionHead
            label="Selected work"
            title={
              <>
                Sample projects, <span className="text-flame">real thinking.</span>
              </>
            }
            intro="Every client and every result below is invented for this demonstration."
          />
        </div>

        {/* Phones: swipeable strip with the next card peeking in. Desktop: grid. */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-12 md:overflow-visible md:px-0 lg:grid-cols-3">
          {work.map((w, i) => (
            <Reveal key={w.t} delay={(i % 3) * 0.08} className="w-[82%] shrink-0 snap-start md:w-auto">
              <article className="group h-full rounded-3xl border border-line bg-paper p-3 md:border-0 md:bg-transparent md:p-0">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line md:aspect-[3/2]">
                  <Image
                    src={`${base}/work/${w.img}.svg`}
                    alt={`${w.t}: fictitious sample project preview`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 82vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="label absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[10px] text-ink md:hidden">
                    {String(i + 1).padStart(2, "0")} / {String(work.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="px-2 pb-2 pt-4 md:flex md:items-start md:justify-between md:gap-4 md:p-0 md:pt-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{w.t}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{w.k}</p>
                  </div>
                  <span className="label mt-4 inline-block rounded-full bg-ink px-3 py-1.5 text-[10px] text-paper md:mt-0 md:shrink-0">
                    {w.r}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="label mt-5 px-5 text-ink-soft md:hidden">Swipe for more →</p>
      </div>
    </section>
  );
}
