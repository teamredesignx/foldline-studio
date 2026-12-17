<div align="center">

# Foldline Studio

**A sample website for a fictitious web design studio, by [Team Redesign](https://teamredesign.com).**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

**[Live demo](https://teamredesignx.github.io/foldline-studio/)**

</div>

---

## What this is

Foldline Studio is a sample project that shows the kind of site Team Redesign builds for small businesses: calm, plain-spoken and easy to act on, on a phone first.

> **This is a fictitious project.** "Foldline Studio" is an invented studio. Every client, result, testimonial, address and figure is made up for demonstration and does not describe any real company. The project images are original abstract artwork.

## Who it is for

- **Team Redesign clients** who want to see what a redesigned services website looks like before they commit.
- **Small business owners** with a tired, cluttered site who want a clear before and after.
- **Developers at Team Redesign** who need a clean, rebrandable base for a studio or services site.

## What it does

- **Before and after hero:** a draggable comparison of an invented dental clinic's old and redesigned homepage.
- **Services, work, process, about, testimonials, FAQ and contact:** every section a services site needs, written in plain words.
- **Built for phones:** tap-to-open services list, swipeable work and testimonials, a process timeline, a full-screen menu and a floating "Book a call" button. Tablet and desktop get card grids.
- **Demo contact form:** it validates and confirms, but sends nothing.
- **Gentle motion:** scroll reveals that respect `prefers-reduced-motion`.

## Design

- **Colour:** paper `#F4F1EA`, ink `#11201B`, moss `#1D3A31`, sage `#C5D6C9`, flame `#E8481C`.
- **Type:** Bricolage Grotesque for headings, Hanken Grotesk for body text, JetBrains Mono for small labels.

## Getting started locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

No environment variables are needed.

## Deployment

- **Vercel:** import the repository and deploy. It builds as a normal Next.js project, and pushes to `main` then deploy automatically.
- **GitHub Pages:** [`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds a static export on every push to `main` and publishes it under `/foldline-studio`. The export is switched on by `NEXT_PUBLIC_STATIC=1`, so the Vercel build is unaffected.

## Project structure

```
app/
├── page.tsx            # The page, composed from section components
├── layout.tsx          # Fonts and metadata
├── globals.css         # Colour tokens and base styles
└── icon.svg            # Favicon
components/             # Nav, Hero, BeforeAfter, Services, Work, Process, About, Voices, Faq, Contact, Footer
public/work/            # Original artwork for the sample projects
```

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Motion.

## Licence

Provided by Team Redesign as a sample project. To reuse it outside a Team Redesign engagement, get in touch via [teamredesign.com](https://teamredesign.com).

---

## Want a website like this?

**[Team Redesign](https://teamredesign.com)** is a website redesign studio. We take confusing websites and make them clear, fast and easy to use on a phone.

**[Send us your website](mailto:contact@teamredesign.com?subject=Website%20redesign&body=Hi%20Team%20Redesign%2C%20here%20is%20my%20website%3A%20)** and we'll show you what a redesign looks like.

| | |
|---|---|
| **Website** | [teamredesign.com](https://teamredesign.com/) |
| **Email** | [contact@teamredesign.com](mailto:contact@teamredesign.com) |
| **GitHub** | [github.com/teamredesignx](https://github.com/teamredesignx) |
| **Instagram** | [instagram.com/teamredesignx](https://www.instagram.com/teamredesignx/) |
| **Facebook** | [facebook.com/teamredesignx](https://www.facebook.com/teamredesignx/) |
| **X** | [x.com/teamredesignx](https://x.com/teamredesignx) |
| **YouTube** | [youtube.com/@teamredesignx](https://www.youtube.com/@teamredesignx) |
| **LinkedIn** | [linkedin.com/company/teamredesignx](https://www.linkedin.com/company/teamredesignx) |

&copy; 2026 Team Redesign. All rights reserved.
