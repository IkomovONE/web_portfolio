<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project

Personal portfolio for Daniil Komov, a junior software engineer. Next.js 16 (App Router, Cache Components) with React 19, TypeScript, and Tailwind v4.

The audience is a hiring manager and a recruiter on a phone. The site should look deliberate, load fast, and be simple enough that the owner can explain every line of it in an interview.

## Routes

- `/` home: name, a five-row index of the other pages, a short "Now" block, and a closing contact band
- `/about`: introduction, focus areas, experience, education, skills, languages and CV download
- `/projects`: numbered project rows with tags and source links
- `/academic`: bachelor's and master's theses with publication links and PDF downloads
- `/references`: recommendations as large quotes
- `/blog`: list of posts, newest first; `/blog/[slug]` for each post
- `/contact`: e-mail and CV buttons, e-mail, phone (when set), GitHub, LinkedIn, location
- `/login`: author login; there is deliberately no password reset route
- `/admin/home`, `/admin/about`, `/admin/projects`, `/admin/references`, `/admin/blog`: authenticated content editor

## Structure

```
src/
  app/
    layout.tsx          fonts, metadata, Navigation and Footer
    page.tsx            home
    globals.css         design tokens, animations
    about/page.tsx
    projects/page.tsx
    academic/page.tsx
    references/page.tsx
    blog/page.tsx
    blog/[slug]/page.tsx
    contact/page.tsx
    login/page.tsx
    admin/               guarded editor routes and server actions
  components/
    Navigation.tsx      header (client: active route and mobile menu)
    Footer.tsx
    PageHeader.tsx      label, display title, lede for subpages
    Line.tsx            masked line reveal for display type
    LocalTime.tsx       client only, time in Vantaa
    CopyEmail.tsx       client only, copies the address
    admin/              accessible editor controls and image forms
  data/
    academic.ts         thesis metadata and local download paths
    portfolio.ts        one-time seed content and shared project types
    posts.ts            one-time seed blog posts and date formatting
  lib/
    content.ts          active content shape and one-time seed
    db.ts               SQLite access, schema validation and sessions tables
    auth.ts             password verification, rate limits and author sessions
    media.ts            validated Sharp image processing and local storage
```

## Content rules

- `src/data/` is the one-time database seed. Active prose comes from SQLite via `readContent()`; edit it through the admin UI or server actions, not by editing the seed after initialisation.
- Posts have a `date` (ISO) and optional `images` with alt text.
- The contact page hides the phone row while the phone is empty.
- Local content and session data live in `frontend/data/portfolio.db`; uploaded pictures live in `frontend/public/uploads/`. Both are ignored by Git and must be backed up and migrated together.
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

## Author access and storage

- `.env.local` contains only the login, a salted PBKDF2 SHA-256 password hash (600,000 iterations), a random Server Actions encryption key and the database path. Never commit real credentials or replace the hash with plaintext.
- Sessions are random opaque tokens, stored only as SHA-256 hashes in SQLite. Cookies are HTTP-only, SameSite Strict, expire after 12 hours and are Secure with the `__Host` prefix in production.
- Every admin route and server action must call `requireAuthor()`. UI visibility alone is not authorization. Login attempts are rate limited per address and globally.
- Uploads accept JPEG, PNG or WebP up to 8 MB. Sharp validates, rotates, resizes and converts them to WebP under a random filename. Do not accept SVG or trust the original filename.
- Keep `.env.local`, `frontend/data/` and `frontend/public/uploads/` out of Git. When moving hosting, set new environment secrets and migrate both the database and uploaded media. Cloud database and object storage adapters can replace `db.ts` and `media.ts`.

## Before you say you are done

```bash
npm run lint
npm run build
```

Both must pass. Check the pages in a browser, not only the HTTP status. The styling was once silently missing while every URL returned 200.

Contrast must meet WCAG AA in light and dark mode. Pages must not scroll horizontally at 320px.
