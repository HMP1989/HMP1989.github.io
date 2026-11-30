# Haniye Mirzaei — Resume Site

A bilingual (English / فارسی) resume site for Haniye Mirzaei, Front-End Developer.

## Live

- English: https://hmp1989.github.io/en/
- فارسی: https://hmp1989.github.io/fa/

## Screenshots

<!-- TODO: add a desktop screenshot, e.g. docs/screenshot-desktop.png -->
<!-- TODO: add a mobile screenshot, e.g. docs/screenshot-mobile.png -->

| Desktop | Mobile |
| --- | --- |
| _coming soon_ | _coming soon_ |

## Features

- **Bilingual:** English (LTR) and Persian with full RTL layout, Persian digits and Solar Hijri dates.
- **Subtle motion:** reveals, parallax and smooth scrolling with Framer Motion and Lenis. With `prefers-reduced-motion`, movement is switched off and content appears without sliding (only soft fades remain).
- **Visual style:** glassmorphism panels and soft bokeh lights.
- **Backend-free contact form:** messages are delivered through Web3Forms.
- **SEO:** sitemap, robots.txt, `hreflang` alternates and Open Graph tags for each language, with a shared preview image.
- **Responsive and accessible:** semantic landmarks, skip link, visible keyboard focus and decorative elements hidden from assistive tech.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router, static export)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis
- Web3Forms
- GitHub Pages

## Project Structure

```
src/
├─ app/
│  ├─ [locale]/            # /en and /fa pages, layout and metadata
│  ├─ global-not-found.tsx # bilingual 404, exported as out/404.html
│  ├─ globals.css          # design tokens, typography, reduced-motion rules
│  ├─ sitemap.ts           # static sitemap
│  └─ robots.ts            # static robots.txt
├─ components/             # sections, layout, motion, projects, contact form, decor, ui
├─ data/                   # all site content, one file per language
│  ├─ resume.en.ts / resume.fa.ts   # resume content
│  ├─ ui.en.ts / ui.fa.ts           # interface copy
│  └─ *.types.ts                    # shared types both languages must satisfy
├─ hooks/
└─ lib/
   ├─ i18n.ts              # locales and direction
   ├─ digits.ts            # Persian digit formatting
   ├─ cv.ts                # CV file lookup
   ├─ fonts.ts             # Poppins and Vazirmatn via next/font
   └─ site.ts              # public site URL
public/
├─ index.html              # root language redirect
├─ og.png                  # Open Graph preview image
├─ logo/                   # logo, also used as the favicon
├─ projects/               # project screenshots
└─ cv/                     # place for CV PDFs (empty for now; the CV button stays hidden until they exist)
```

All copy lives in `src/data/`; components don't hard-code text.

## Getting Started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then add your Web3Forms access key
npm run dev                  # http://localhost:3000/en/
```

## Build & Preview

```bash
npm run build     # static export to out/
npm run preview   # serve out/ locally (npx serve out)
```

## Deployment

The site is deployed manually to GitHub Pages with the [`gh-pages`](https://www.npmjs.com/package/gh-pages) package:

```bash
npm run deploy
```

This script:

1. runs `next build`, which exports the static site to `out/`;
2. creates `out/.nojekyll`, because GitHub Pages runs Jekyll by default and ignores folders starting with `_` such as `_next/`;
3. publishes `out/` to the `gh-pages` branch.

GitHub Pages settings: **Source:** Deploy from a branch, **Branch:** `gh-pages` / `(root)`.

Source code and the live site are updated separately. After a change, `git push` updates the code on `main`, and `npm run deploy` updates the live site.

## Notes

- **No middleware:** Next.js middleware doesn't run in a static export, so the root URL (`/`) is handled by `public/index.html`. It detects the browser language and redirects to `/fa/` or `/en/`, with a `<meta refresh>` fallback to `/en/`.
- **404 page:** GitHub Pages serves `out/404.html` for unknown URLs. It is generated from `src/app/global-not-found.tsx` (enabled with `experimental.globalNotFound`), so it shows the site's own bilingual page.
- **Open Graph image:** a static `public/og.png` rather than a generated route, because GitHub Pages picks the `Content-Type` from the file extension.
- **Web3Forms key:** the build reads `NEXT_PUBLIC_WEB3FORMS_KEY` from `.env.local`, which is git-ignored. Web3Forms access keys are public by design and are visible in the site's code. The form is restricted to the site's domain.
- **Privacy:** the site intentionally lists no email address or phone number; visitors get in touch through the contact form.

## Built with AI

Haniye Mirzaei designed and directed the project. [Claude Code](https://claude.com/claude-code) implemented it, and Haniye reviewed and tested every change. A quality-review agent defined in [`.claude/agents/resume-qa.md`](.claude/agents/resume-qa.md) checks privacy, bilingual consistency and accessibility after each change.
