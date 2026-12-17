# Foldline Studio

**A sample project by [Team Redesign](https://x.com/teamredesignx): a fictitious web design studio and its website.**

> **This is a fictitious project.** "Foldline Studio" is an invented studio. Every client, result, testimonial, address and figure is made up for demonstration and does not describe any real company. The project images are original abstract artwork.

## The idea

Team Redesign redesigns websites for small businesses. This sample shows the kind of site we build: calm, plain-spoken and easy to act on.

- The hero is a draggable **before / after** of an invented dental clinic's homepage.
- Sections: services, selected work, process, about, testimonials, FAQ and a demo contact form.
- Written for business owners, not developers.

## Design

- **Colour:** paper `#F4F1EA`, ink `#11201B`, moss `#1D3A31`, sage `#C5D6C9`, flame `#E8481C`.
- **Type:** Bricolage Grotesque (headings), Hanken Grotesk (body), JetBrains Mono (small labels).
- **Motion:** gentle scroll reveals with `motion`. Reduced-motion preferences are respected.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, `motion`.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # ESLint
```

## Deployment

- **Vercel** (team `teamredesignx`) builds it as a normal Next.js project. No environment variables needed.
- **GitHub Pages** is deployed by `.github/workflows/pages.yml` on every push to `main`: a static export under `/foldline-studio`, switched on by `NEXT_PUBLIC_STATIC=1`.

## Layout

```
app/          layout, page, global styles, icon
components/   Nav, Hero, BeforeAfter, Services, Work, Process, About, Voices, Faq, Contact, Footer
public/work/  original artwork for the sample projects
```

## Credits

Designed and built by Team Redesign. All content is invented; do not present it as a real company's information.
