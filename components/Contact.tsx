"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none transition focus:border-flame";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="label mb-4 text-flame-deep">Let&apos;s talk</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Tell us about <span className="text-flame">your site.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            This is a demo form. It does not send anything and nobody will reply. In a real project this is where a
            short, friendly enquiry would start.
          </p>
          <dl className="mt-10 space-y-4 text-ink-soft">
            <div>
              <dt className="label text-ink">Studio (fictitious)</dt>
              <dd>12 Sample Lane, Exampleton</dd>
            </div>
            <div>
              <dt className="label text-ink">Email (placeholder)</dt>
              <dd>hello@example.com</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          {sent ? (
            <div role="status" className="rounded-3xl bg-moss p-10 text-paper">
              <h3 className="font-display text-3xl font-semibold">Thanks, this was a demo.</h3>
              <p className="mt-3 text-paper/75">
                Nothing was sent. In a live version, you would hear back within one working day.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 rounded-full bg-paper px-6 py-3 font-medium text-ink transition hover:bg-flame hover:text-white"
              >
                Reset the form
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5 rounded-3xl border border-line bg-paper-deep p-6 md:p-9"
            >
              <label className="block text-sm font-medium">
                Your name
                <input required name="name" autoComplete="name" className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input required type="email" name="email" autoComplete="email" className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-medium">
                What would you like to improve?
                <select name="topic" className={`${field} mt-2`} defaultValue="Redesign my site">
                  <option>Redesign my site</option>
                  <option>Build a new site</option>
                  <option>Speed up my site</option>
                  <option>Just a question</option>
                </select>
              </label>
              <label className="block text-sm font-medium">
                A few words about it
                <textarea name="message" rows={4} className={`${field} mt-2 resize-y`} />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-flame px-7 py-3.5 font-medium text-white transition hover:bg-flame-deep"
              >
                Send demo enquiry
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
