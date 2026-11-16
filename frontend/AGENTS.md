<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project

Personal portfolio for Daniil Komov, a junior software engineer. Next.js 16 (App Router, Cache Components) with React 19, TypeScript, and Tailwind v4.

The audience is a hiring manager and a recruiter on a phone. The site should look deliberate, load fast, and be simple enough that the owner can explain every line of it in an interview.

## Routes

- `/` home: name, a four-row index of the other pages, a short "Now" block, and a closing contact band
- `/about`: introduction, focus areas, experience, education, skills, languages
- `/projects`: numbered project rows with tags and source links
- `/references`: recommendations as large quotes
- `/blog`: list of posts, newest first; `/blog/[slug]` for each post
- `/contact`: e-mail button, e-mail, phone (when set), GitHub, LinkedIn, location

## Structure

```
src/
  app/
    layout.tsx          fonts, metadata, Navigation and Footer
    page.tsx            home
    globals.css         design tokens, animations
    about/page.tsx
    projects/page.tsx
    references/page.tsx
    blog/page.tsx
    blog/[slug]/page.tsx
    contact/page.tsx
  components/
    Navigation.tsx      header (client: active route and mobile menu)
    Footer.tsx
    PageHeader.tsx      label, display title, lede for subpages
    Line.tsx            masked line reveal for display type
    LocalTime.tsx       client only, time in Vantaa
    CopyEmail.tsx       client only, copies the address
  data/
    portfolio.ts        all personal content, skills, projects, experience, sections
    posts.ts            blog posts
```

## Content rules

- Copy lives in `src/data/`. Components do not hardcode prose.
- Posts have a `date` (ISO) and optional `images` with alt text. Post files live in `src/data/posts.ts`.
- The phone number is empty until the owner supplies it. The contact page hides the row while it is empty.
- Do not invent projects, employers, dates, metrics, certifications, or quotes. Add a clearly marked placeholder and tell the owner which entries need real details.

## Design rules

- One display face (Newsreader, roman and italic) and one text face (Instrument Sans). The accent colour is the only colour.
- No cards, no bento grids, no gradients or glow decoration, no backdrop blur, no emoji, no icon library.
- Hairline rules and whitespace do the structural work.
- Use "to" for date ranges, not dashes. Avoid dashes in copy generally.
- Display headings use the `Line` mask. Keep its padding, or tall letters get clipped at the top.
- Lists are smaller than their titles on purpose. Titles stay large; descriptions, tags and metadata stay small.
- Motion is CSS only (`animate-line`, `animate-rise`, `animate-fade`) and respects reduced motion. Do not add scroll-triggered JavaScript for decoration.

## Code rules

- Server Components by default. Add `"use client"` only where state or browser APIs are needed.
- Named exports for components. Page files use default exports.
- TypeScript strict. No `any`, no non-null assertions.
- Do not use `ssr: false` for page content. Content must be in the prerendered HTML.
- Read the relevant Next.js 16 guide in `node_modules/next/dist/docs/` before using an API for the first time.

## Before you say you are done

```bash
npm run lint
npm run build
```

Both must pass. Check the pages in a browser, not only the HTTP status. The styling was once silently missing while every URL returned 200.

Contrast must meet WCAG AA in light and dark mode. Pages must not scroll horizontally at 320px.
