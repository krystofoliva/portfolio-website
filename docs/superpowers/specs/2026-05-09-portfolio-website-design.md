# Portfolio Website — Design Spec

**Date:** 2026-05-09
**Owner:** Krystof Oliva
**Status:** Approved for implementation planning

## Goal

Ship a single-page personal portfolio website at `krystofoliva.com` that lets recruiters and hiring managers quickly evaluate Krystof for full-stack engineering roles. Optimize for fast scanning and clear signal, not for breadth.

## Audience & positioning

- **Primary audience:** recruiters and hiring managers screening for full-stack engineering candidates.
- **Positioning:** full-stack generalist (TypeScript / React / Next.js / Python / Postgres). The CTU CS+AI BS thesis (LLM + RAG, ICU clinical decision support) is included to seed credibility for future AI/LLM-focused roles, but is not the lead.
- **Tone:** modern dev portfolio. Dark default, mono accents, restrained motion. Vercel/Linear-adjacent. Confident, not flashy.

## Success criteria

- A recruiter visiting `krystofoliva.com` on a phone or laptop can answer "should we interview this person?" in under 60 seconds without scrolling sideways or hunting for links.
- One-click access to: GitHub, LinkedIn, email, downloadable CV PDF.
- Lighthouse: ≥ 95 across Performance, Accessibility, Best Practices, SEO on mobile.
- Quick to update: changing a job title or adding an experience bullet is a single edit in `lib/content.ts`.

## Out of scope (v1)

These are intentional cuts to keep the ship-quickly scope tight:

- Project case study pages.
- Writing / blog section.
- Contact form (uses `mailto:` link instead).
- CMS or admin UI.
- Internationalization.
- Animation library (Framer Motion, etc.).
- Analytics dashboards beyond Vercel's built-in.

A future revision can add a `/writing` section to support the AI/LLM positioning shift; the design leaves room for this without requiring rework.

## Stack

- **Framework:** Next.js 15 (App Router) + TypeScript.
- **Styling:** Tailwind CSS v4.
- **Theming:** `next-themes` for dark/light toggle (system preference aware, persisted in `localStorage`).
- **Typography:** Geist Sans + Geist Mono via `next/font/google`.
- **Icons:** `lucide-react` (GitHub, LinkedIn, mail, sun/moon, download arrow).
- **Hosting:** Vercel.
- **Analytics:** Vercel Web Analytics (cookieless).

The site is fully statically generated. No API routes, no database, no auth, no runtime server logic.

## Page structure

A single route at `app/page.tsx`. Single column, max width approximately 640–720px, centered. Top to bottom:

1. **Header bar** — minimal. "KO" mark on the left, theme toggle on the right. `position: sticky; top: 0` with a translucent backdrop blur (`backdrop-blur` + a semi-opaque background that matches the active theme), constrained to the same max-width as the body.
2. **Hero**
   - Name (large, ~40–48px, scaled with `clamp()`).
   - Subhead line: "Full-Stack Software Engineer · Prague, Czech Republic".
   - Two-sentence summary (initial draft, editable by the user before launch): "Full-stack engineer with 2+ years shipping production web apps, internal tools, and AI integrations across TypeScript, React/Next.js, Python, and PostgreSQL. Currently completing a BS in Computer Science and Artificial Intelligence at CTU."
   - Inline link row: GitHub, LinkedIn, email, "Download CV" (PDF).
3. **Experience** — three entries in reverse chronological order.
   - The Block — Full-Stack Software Engineer (Jan 2026 – present).
   - Access Protocol — Full-Stack Software Engineer (Mar 2025 – Dec 2025).
   - Beach Camps Dubai — Founder (Oct 2024 – Feb 2025). Kept as a full entry; the booking-engine work and team leadership are real signal.
   - Each entry: company, role, dates (mono, muted), and 2–3 bullet points pulled from the CV.
4. **Education** — CTU CS+AI BS, including the RAG thesis description as a visible bullet (this is the strongest AI signal on the page).
5. **Skills** — three subgroups rendered as compact pill rows:
   - Languages: TypeScript, JavaScript, Python, PHP, C, SQL.
   - Frameworks: React, Next.js, Tailwind CSS, Node.js, Nuxt, Vue, WordPress, SvelteKit, ASP.NET Core.
   - Tools & DevOps: AWS, Vercel, Supabase, Docker, Orbstack, Git, Claude Code, PostgreSQL, REST APIs.
6. **Footer** — small. "© 2026 Krystof Oliva · krystofoliva.com" plus a repeat of the contact link row.

## Visual system

- **Color (dark mode, default):** background `zinc-950`, foreground `zinc-100`, muted text `zinc-400`, borders `zinc-800`.
- **Color (light mode):** background `white`, foreground `zinc-900`, muted text `zinc-500`, borders `zinc-200`.
- **Accent:** `blue-500` for link color and hover states only. No decorative color elsewhere.
- **Typography scale:** body 16px / line-height 1.6 (Geist Sans). Hero name ~40–48px (`clamp(2.25rem, 6vw, 3rem)`). Section labels ~13px, uppercase, tracked, muted (Geist Sans). Dates and skill pills in Geist Mono.
- **Spacing:** generous vertical rhythm. `py-6` between bullets within a section, `py-12` between sections.
- **Motion:** minimal. `transition-colors` on links and theme toggle (~150ms). No scroll-triggered animations. `prefers-reduced-motion` respected (effectively a no-op since motion is already minimal).
- **Responsive:** mobile-first single column. No layout breakpoints needed beyond font-size scaling.

## Accessibility

- Semantic landmarks: `<header>`, `<main>`, `<section>` (each major section), `<footer>`.
- Each section has a heading; section ordering is linear and matches visual order.
- `:focus-visible` rings on all interactive elements (links, buttons).
- Color contrast ≥ WCAG AA in both themes.
- Theme toggle is a `<button>` with an accessible name (e.g., `aria-label="Toggle theme"`).
- All icon-only links have `aria-label`s.
- Skip-to-content link in the header (visually hidden until focused).

## Content model

All CV content lives in a single typed module so updates are one-file edits:

```ts
// lib/content.ts
export const profile = { name, role, location, summary, links: { github, linkedin, email, cv } };
export const experience: Experience[] = [ ... ];
export const education: Education[] = [ ... ];
export const skills: { languages: string[]; frameworks: string[]; tools: string[] };
```

Component files import from `lib/content.ts` and render. The page's JSX is structural, not a content store.

The CV PDF is served as a static asset at `public/krystof-oliva-cv.pdf`. Replacing the file (same filename) is the entire update flow.

## Repo layout

```
portfolio-website/
├── app/
│   ├── layout.tsx                # fonts, ThemeProvider, root metadata
│   ├── page.tsx                  # the page; composes section components
│   ├── opengraph-image.tsx       # next/og auto-generated OG image
│   ├── robots.ts                 # static robots.txt
│   ├── sitemap.ts                # static sitemap.xml
│   └── globals.css               # Tailwind v4 directives + CSS theme tokens
├── components/
│   ├── theme-toggle.tsx
│   ├── header.tsx
│   ├── footer.tsx
│   ├── hero.tsx
│   ├── experience-item.tsx
│   ├── education-item.tsx
│   ├── skills.tsx
│   ├── section.tsx               # reusable <Section title> wrapper
│   └── icon-link.tsx             # icon + label, used in hero/footer link rows
├── lib/
│   └── content.ts
├── public/
│   ├── krystof-oliva-cv.pdf
│   └── favicon.svg
├── next.config.ts
├── tsconfig.json
├── package.json
├── README.md
└── docs/superpowers/specs/2026-05-09-portfolio-website-design.md  (this file)
```

## SEO & metadata

- `app/layout.tsx` exports `metadata` with `title`, `description`, `openGraph`, `twitter`, `themeColor`, and `metadataBase` set to `https://krystofoliva.com`.
- `app/opengraph-image.tsx` uses `next/og` to generate a 1200×630 OG image at build time: name + role on a dark gradient, no design dependencies.
- `app/robots.ts` and `app/sitemap.ts` use Next's built-in conventions.
- A `<link rel="canonical">` points at the production URL.

## Deployment

- New GitHub repository, public.
- Vercel project linked to `main`. Pushes to `main` deploy production; all other branches get preview URLs.
- Domain `krystofoliva.com` (apex + `www`) attached to the Vercel project. DNS configured at the registrar per Vercel's standard instructions.
- `VERCEL_ANALYTICS_ID` provided automatically by Vercel; no env vars otherwise.

## Open questions

None at the time of writing. The user has approved the design walkthrough. Implementation planning proceeds next.
