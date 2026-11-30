# Haniye Mirzaei — Personal Resume Site

A bilingual (English / Persian) personal resume site. Minimal, calm and soft: a lavender scrolling landing page with large numbered sections, gentle fade-up reveals, light parallax and a dark violet skills section.

- `/en` — English, left-to-right
- `/fa` — Persian, right-to-left, Persian digits and Solar Hijri dates
- `/` — redirects to `/fa` when the browser prefers Persian, otherwise `/en`

## Stack

- [Next.js 16](https://nextjs.org) (App Router, statically generated)
- TypeScript (strict)
- Tailwind CSS v4
- Framer Motion: reveals, hero line masks, parallax, timeline fill
- Lenis: smooth scrolling (turned off for `prefers-reduced-motion`)
- `next/font`: Poppins for Latin text, Vazirmatn for Persian

There are no external images, CDNs or 3D/WebGL. Decorations are plain SVG/CSS.

## Project structure

```
src/
├─ proxy.ts                 # “/” → /en or /fa based on Accept-Language
├─ app/
│  ├─ [locale]/
│  │  ├─ layout.tsx         # <html lang dir>, fonts, metadata, hreflang, Open Graph
│  │  ├─ page.tsx           # composes the sections
│  │  ├─ opengraph-image.tsx
│  │  └─ not-found.tsx
│  ├─ globals.css           # design tokens, typography, reduced-motion rules
│  ├─ sitemap.ts
│  └─ robots.ts
├─ components/
│  ├─ layout/               # Nav, LangSwitch, Loader, Badge
│  ├─ sections/             # Hero, About, Skills, Experience (+Timeline), Projects, Contact
│  ├─ ui/                   # Logo, Button, CvButton, Chip, …
│  ├─ projects/             # ProjectStack (sticky cards), ProjectVisual, AllProjectsDialog
│  ├─ motion/               # Reveal, MaskLines, Parallax, SmoothScroll, motion tokens
│  └─ decor/                # Orbs, GlassBrowser, GlassCode (aria-hidden)
├─ data/
│  ├─ resume.types.ts       # shared Resume type
│  ├─ resume.en.ts / resume.fa.ts
│  ├─ ui.types.ts
│  └─ ui.en.ts / ui.fa.ts   # interface copy
├─ hooks/                   # useNavTheme, useScrolled, useBottomOnDark
└─ lib/                     # i18n, digits, CV lookup, site URL
public/
├─ logo/hmp-logo.svg        # source logo (also the favicon)
└─ cv/                      # resume-en.pdf / resume-fa.pdf go here
```

All copy lives in `src/data/`. Components never hard-code text.

## Running locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

## Editing content

- **Resume content:** `src/data/resume.en.ts` and `src/data/resume.fa.ts`. Both must satisfy the `Resume` type. Search for `TODO` to find missing details.
- **CV files:** add `public/cv/resume-en.pdf` and `public/cv/resume-fa.pdf`. Until they exist, the CV buttons show a disabled “coming soon” state, and the build still passes.
- **Site URL:** canonical, hreflang and OG URLs use `NEXT_PUBLIC_SITE_URL`. On Vercel they fall back to the production domain automatically.

## Contact form (Web3Forms)

The contact form sends messages through [Web3Forms](https://web3forms.com). It needs one environment variable:

```bash
cp .env.example .env.local   # then fill in NEXT_PUBLIC_WEB3FORMS_KEY
```

- `.env.local` is git-ignored; never commit the key.
- **Deploying on Vercel:** add `NEXT_PUBLIC_WEB3FORMS_KEY` under *Project → Settings → Environment Variables* as well, then redeploy. Without it the site still builds, but the form shows an error when sending.
- As a `NEXT_PUBLIC_` variable the key ends up in the browser bundle. That is expected for Web3Forms access keys, which are made for client-side use.

## Privacy notes

- The site contains no phone number, date of birth or marital status.
- The site contains no email address either: visitors reach out through the contact form, which is delivered by Web3Forms.

## Accessibility & motion

- Semantic landmarks, a single `h1`, a skip link and visible keyboard focus.
- All decorative elements are `aria-hidden` and `pointer-events: none`.
- Only `transform` and `opacity` are animated, with a light blur on reveals.
- With `prefers-reduced-motion`, the loader, reveals, parallax and Lenis are disabled and content appears immediately.

## Built with AI

This site was designed and directed by Haniye Mirzaei and implemented with [Claude Code](https://claude.com/claude-code), Anthropic’s AI coding agent. Haniye then reviewed, refined and tested every part of it. The planning, design decisions and final review were human; much of the implementation was AI-assisted.
