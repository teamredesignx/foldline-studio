import { Logo } from "./Nav";
import { site } from "@/content/site";

export default function Footer() {
  const socials = site.footer.socials.filter((s) => s.href);
  return (
    <footer className="on-dark relative overflow-hidden bg-ink px-5 pt-16 text-paper md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo light />
          <p className="mt-4 max-w-md text-sm text-paper/60">{site.footer.blurb}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-paper underline decoration-highlight underline-offset-4 hover:text-highlight">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="label text-paper/50">
          © {new Date().getFullYear()} {site.legalName}
        </p>
      </div>
      <p
        aria-hidden
        className="display mx-auto mt-10 max-w-7xl select-none overflow-hidden text-center text-[clamp(5rem,26vw,24rem)] leading-[0.78] text-paper/[0.07]"
      >
        {site.name}
      </p>
    </footer>
  );
}
