<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project

Personal portfolio site. Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4.

The audience is a hiring manager. The site must look intentional, load fast, work on a
phone, and be simple enough that the owner can explain every line of it in an interview.
That last point is a hard constraint: prefer the obvious implementation over the clever one.

## Stack facts (Next.js 16 — verify against `node_modules/next/dist/docs/`)

- Server Components are the default. Add `'use client'` only for interactivity.
- `next/image` for images, `next/font` for fonts. No raw `<img>`, no manual font imports.
- Route handlers live in `src/app/**/route.ts`.
- `params` and `searchParams` are async in this version — await them.
- Tailwind v4 is CSS-first: theme tokens live in `@theme` inside `src/app/globals.css`.
  There is no `tailwind.config.js`; do not create one.

## Existing structure — extend it, do not restructure it

```
src/
  app/
    layout.tsx        root layout, fonts, metadata
    page.tsx          home — composes the sections
    globals.css       theme tokens, base styles
  components/
    Navigation.tsx    top nav
    Footer.tsx
    sections/         Hero, About, Experience, Projects, Skills, Recommendations, Contact
    ui/               Button, Card, Tag
  data/
    portfolio.ts      ALL content lives here
```

## Content rules — important

All copy, projects, experience, skills and recommendations live in
`src/data/portfolio.ts` as exported consts. **Components never hardcode text content.**
The owner edits the data file, not the components. When adding a section, add its data
to `portfolio.ts` first, then render it.

## Conventions in this codebase — match them

- Section components are `"use client"` and use `useInView` from
  `react-intersection-observer` (`{ threshold: 0.1, triggerOnce: true }`) for scroll
  reveals. Reuse that pattern for new sections rather than inventing another.
- Named exports (`export function Projects()`), not default exports.
- Every section is a `<section id="...">` — the id is the nav anchor. Keep them in sync
  with `Navigation.tsx`.
- Dark mode is class-based: `dark:` Tailwind variants. Light and dark must both look
  deliberate; every colour pair needs checking in both.
- Spacing rhythm already in use: `py-20 lg:py-32` on sections, `px-6` gutters,
  `max-w-6xl mx-auto` inner wrapper, `mb-16` between the heading block and content.
  Reuse these rather than inventing new scales.
- The section heading pattern is a coloured pill label, then an `h2`, then a
  `max-w-2xl` subtitle. Copy that structure for new sections.

## Code style

- TypeScript strict. No `any`, no non-null assertions (`!`) to silence the compiler.
- Prefer `const`. Comments explain *why*, never *what*.
- One component per file; keep a component under ~150 lines.
- No barrel files — import the module directly.

## Accessibility and quality bar

- Semantic HTML first: `header`, `nav`, `main`, `section`, `footer`, real `h1`–`h2` order.
- Every image needs meaningful `alt` (or `alt=""` if decorative).
- Interactive elements are real `button`/`a`, keyboard reachable, with a visible focus ring.
- Contrast must pass WCAG AA in both light and dark mode.
- Mobile-first: must not scroll horizontally at 320px.

## Before you say you are done

Run both and fix everything they report:

```bash
npm run lint
npm run build
```

Never report success while either command fails. If a build error appears, read the full
error and fix the cause — do not disable a lint rule or add `any` to get a green build.

## Content accuracy

This is a real CV. Do not invent projects, employers, dates, metrics, or certifications.
If a section needs content that does not exist in `portfolio.ts`, add a clearly marked
placeholder in the data file and tell the owner which entries need their real details.
