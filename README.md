<div align="center">

# Foldline

**A one-page website template for any business. Edit one file, deploy anywhere.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

</div>

---

## What you get

A calm, fast, phone-first website with a folded-paper look: dog-eared cards, a diagonal crease behind the hero, and a hero slider that folds flat as you scroll.

- **Sections:** hero, before/after slider, scrolling ticker, services, work, process timeline, about and stats, testimonials, FAQ, contact form, footer.
- **One content file:** every word, link, colour and image path is in [`content/site.ts`](content/site.ts).
- **Works for any business:** dentists, trades, restaurants, consultants, clinics, studios, shops, schools. The copy is generic on purpose.
- **Phone first:** tap-to-open services, swipeable work, full-screen menu, floating call-to-action button.
- **Fast and accessible:** static page, reduced-motion support, keyboard-friendly, semantic HTML.
- **No database, no accounts, no environment variables.**

## Quick start

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>, then open `content/site.ts` and start replacing the text.

## Make it yours

Everything below is done in `content/site.ts` unless noted.

| I want to... | Do this |
| --- | --- |
| Change business name, logo letter and footer | `name`, `legalName`, `footer` (the logo shows the first letter of `name`; edit `Logo` in `components/Nav.tsx` for a custom mark) |
| Change colours | `theme`. Five roles: paper, ink, accent, tint, highlight |
| Change headings | Edit the `title` fields. Wrap words in `*asterisks*` to make them the italic accent word |
| Hide a section | Set it to `false` in `sections` |
| Reorder sections | Move the lines in `app/page.tsx` |
| Add or remove services, FAQs, projects, steps | Add or delete items in the lists |
| Use your own project photos | Drop images into `public/work/` and point `image` at them (3:2 works best) |
| Use your own before/after | Replace `public/compare/before.svg` and `after.svg`, or change the paths. Set `sections.compare` to `false` to remove it |
| Change fonts | Swap the three imports at the top of `app/layout.tsx` for any Google Font |
| Change the favicon | Replace `app/icon.svg` (or add `app/icon.png`) |
| Add your address, phone and email | `contact` |
| Receive form messages | Set `contact.formAction` to a form service URL such as `https://formspree.io/f/yourid`. Leave it empty and the form opens the visitor's email app instead |

### Before you launch

- [ ] Replace every placeholder name, figure and quote (stats and testimonials especially). Only publish real results and real customer words.
- [ ] Set `url` and `description` for search and link previews.
- [ ] Replace the favicon and project images.
- [ ] Set `contact.formAction` and send yourself a test message.

## Deploy

```bash
npm run build
```

- **Vercel or Netlify:** import the repository and deploy. No settings needed.
- **Static hosting (GitHub Pages, any web host):** set `NEXT_PUBLIC_STATIC=1` for the build and upload the `out` folder. For a subfolder URL also set `NEXT_PUBLIC_BASE_PATH=/your-folder`. A ready-made GitHub Pages workflow is in `.github/workflows/pages.yml`.

## Project structure

```
content/site.ts       # All copy, colours, links and toggles. Edit this.
app/
├── page.tsx          # Section order
├── layout.tsx        # Fonts, metadata and theme colours
├── globals.css       # Base styles
└── icon.svg          # Favicon
components/           # One file per section
public/work/          # Project images
public/compare/       # Before/after images
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Motion.

## Licence

See [LICENSE.md](LICENSE.md). In short: one licence covers one website, for you or your client. You may not resell or redistribute the template itself.

## Support

Questions about setup: [contact@teamredesign.com](mailto:contact@teamredesign.com).

&copy; 2026 Team Redesign.
