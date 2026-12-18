"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import { rich } from "./rich";
import { site } from "@/content/site";

const c = site.contact;

const field =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);
    const data = new FormData(e.currentTarget);

    if (!c.formAction) {
      // No form service set up: open the visitor's email app with the message filled in.
      const body = ["name", "email", "topic", "message"].map((k) => `${k}: ${data.get(k) ?? ""}`).join("\n");
      window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(String(data.get("topic")))}&body=${encodeURIComponent(body)}`;
      setSent(true);
      return;
    }

    try {
      const res = await fetch(c.formAction, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setError(true);
    }
  }

  return (
    <section id="contact" className="px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="label mb-5 flex items-center gap-3 text-accent">
            <span className="h-px w-8 bg-current" aria-hidden /> {c.label}
          </p>
          <h2 className="display text-[clamp(3rem,8vw,7rem)]">{rich(c.title)}</h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">{c.intro}</p>
          <dl className="mt-10 space-y-4 text-ink-soft">
            {c.email && (
              <div>
                <dt className="label text-ink">Email</dt>
                <dd>
                  <a href={`mailto:${c.email}`} className="hover:text-accent">
                    {c.email}
                  </a>
                </dd>
              </div>
            )}
            {c.phone && (
              <div>
                <dt className="label text-ink">Phone</dt>
                <dd>
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                    {c.phone}
                  </a>
                </dd>
              </div>
            )}
            {c.address && (
              <div>
                <dt className="label text-ink">Find us</dt>
                <dd>{c.address}</dd>
              </div>
            )}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          {sent ? (
            <div role="status" className="on-dark rounded-3xl bg-accent p-10 text-white">
              <h3 className="display text-5xl">{c.successTitle}</h3>
              <p className="mt-3 text-white/80">{c.successText}</p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 rounded-full bg-paper px-6 py-3 font-medium text-ink transition hover:bg-highlight"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="dogear space-y-5 rounded-l-3xl bg-paper-deep p-6 md:p-10">
              <label className="block text-sm font-medium">
                Your name
                <input required name="name" autoComplete="name" className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input required type="email" name="email" autoComplete="email" className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-medium">
                {c.topicLabel}
                <select name="topic" className={`${field} mt-2`} defaultValue={c.topics[0]}>
                  {c.topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium">
                {c.messageLabel}
                <textarea name="message" rows={4} className={`${field} mt-2 resize-y`} />
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-700">
                  Something went wrong. Please try again or email us directly.
                </p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-accent px-7 py-4 font-medium text-white transition hover:-translate-y-0.5 hover:bg-accent-deep"
              >
                {c.submitLabel}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
