import Image from "next/image";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { asset } from "./rich";
import { site } from "@/content/site";

const { label, title, intro } = site.work;

const work = site.work.items.map((w) => ({ t: w.title, k: w.kind, r: w.result, img: w.image }));

export default function Work() {
  return (
    <section id="work" className="on-dark bg-ink py-24 text-paper md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="px-5 md:px-0">
          <SectionHead dark label={label} title={title} intro={intro} />
        </div>

        {/* Phones: swipeable strip. Desktop: a bento grid, first project twice as wide. */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible md:px-0 lg:grid-cols-6">
          {work.map((w, i) => (
            <Reveal
              key={w.t}
              delay={(i % 3) * 0.08}
              className={`w-[82%] shrink-0 snap-start md:w-auto ${i === 0 ? "lg:col-span-4" : i === 1 ? "lg:col-span-2" : "lg:col-span-2"} ${i === 3 ? "lg:col-span-4" : ""}`}
            >
              <article className="group h-full">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-paper/5 md:aspect-[3/2] lg:aspect-auto lg:h-[22rem]">
                  <Image
                    src={asset(w.img)}
                    alt={`${w.t}: project preview`}
                    fill
                    sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 82vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:-rotate-1"
                  />
                  <span className="label absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-[10px] text-ink">
                    {String(i + 1).padStart(2, "0")} / {String(work.length).padStart(2, "0")}
                  </span>
                  <span className="label absolute bottom-4 right-4 rounded-full bg-highlight px-3 py-1.5 text-[10px] text-ink md:translate-y-3 md:opacity-0 md:transition md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    {w.r}
                  </span>
                </div>
                <div className="px-1 pt-5">
                  <h3 className="display text-4xl md:text-5xl">{w.t}</h3>
                  <p className="mt-2 text-sm text-paper/55">
                    {w.k} <span className="md:hidden">· {w.r}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="label mt-5 px-5 text-paper/50 md:hidden">Swipe for more →</p>
      </div>
    </section>
  );
}
