"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Phones only: a floating "Book a call" pill that appears after the hero and hides at the contact form. */
export default function MobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = document.getElementById("contact");
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.1 });
    if (el) io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !atContact;
  return (
    <a
      href={site.cta.href}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_color-mix(in_srgb,var(--color-accent)_70%,transparent)] transition duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {site.cta.label} <span aria-hidden>→</span>
    </a>
  );
}
