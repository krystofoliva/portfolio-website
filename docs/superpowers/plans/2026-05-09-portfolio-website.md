# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a single-page personal portfolio at `krystofoliva.com` that lets recruiters evaluate Krystof for full-stack engineering roles in under 60 seconds.

**Architecture:** Statically generated Next.js 15 App Router site, deployed on Vercel. All CV content lives in one typed module (`lib/content.ts`) and is rendered into a single page composed of small, single-responsibility section components. Dark/light theming via `next-themes`, Geist Sans + Mono via `next/font/google`, no runtime server logic.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS v4, `next-themes`, `lucide-react`, `@vercel/analytics`, Geist Sans + Mono. Package manager: pnpm.

**Test ladder (project-appropriate, no unit-test scaffolding):**
1. TypeScript `--strict` (caught at edit time and during build).
2. `pnpm build` after each non-trivial task — fails on type errors, broken imports, missing exports.
3. `pnpm dev` smoke test after UI tasks — visually confirm the section renders correctly in both themes.
4. Lighthouse audit before deploy (Task 16).

This is appropriate because the codebase has no business logic, no data transforms, no async flows worth unit-testing. The page is content + layout. Adding Vitest + component tests for `<Hero>` rendering "Krystof Oliva" would be ceremony and is out of scope per the spec.

**Spec reference:** `docs/superpowers/specs/2026-05-09-portfolio-website-design.md`

---

## Task 1: Initialize Next.js project + git

**Files:**
- Create: entire scaffold from `create-next-app`
- Create: `.gitignore` (created by `create-next-app`, verify it covers `.next`, `node_modules`, `.env*`, `.vercel`, `.superpowers`)
- Create: `README.md` (replace the default)

- [ ] **Step 1: Initialize git repo at the project root**

The repo doesn't exist yet. Initialize before scaffolding so the scaffold lands as the first commit.

```bash
cd /Users/krystofoliva/Documents/portfolio-website
git init -b main
```

Expected: `Initialized empty Git repository in .../portfolio-website/.git/`

- [ ] **Step 2: Add `.superpowers/` to a baseline `.gitignore` so the brainstorm session dir doesn't get committed**

The `create-next-app` step in Step 3 will overwrite this; that's fine — we'll re-add the entry in Step 4.

```bash
echo ".superpowers/" > .gitignore
```

- [ ] **Step 3: Scaffold Next.js inside the existing directory**

Run from inside `/Users/krystofoliva/Documents/portfolio-website` so the scaffold lands here, not in a subdirectory. The flags non-interactively select the spec's stack (App Router, TypeScript, Tailwind, ESLint, no `src/` directory, default import alias).

```bash
pnpm dlx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --import-alias "@/*" \
  --use-pnpm \
  --turbopack \
  --skip-install
```

Expected: scaffold writes `app/`, `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `app/globals.css`, etc. The `docs/` directory is preserved.

If the CLI complains the directory is not empty, re-run with `--yes` to confirm overwriting non-conflicting files. The `docs/` and `.superpowers/` folders should not conflict.

- [ ] **Step 4: Re-merge `.gitignore` so `.superpowers/` stays ignored**

`create-next-app` overwrote our one-line `.gitignore`. Append the brainstorm session directory.

```bash
echo "" >> .gitignore
echo "# Brainstorm sessions" >> .gitignore
echo ".superpowers/" >> .gitignore
```

- [ ] **Step 5: Install dependencies**

```bash
pnpm install
```

Expected: lockfile created, `node_modules/` populated, no errors.

- [ ] **Step 6: Verify the scaffold builds**

```bash
pnpm build
```

Expected: build succeeds, `.next/` produced. Output includes a "Compiled successfully" line.

- [ ] **Step 7: Replace the default README with a minimal project README**

Overwrite `README.md` with the content below.

```markdown
# krystofoliva.com

Personal portfolio site for Krystof Oliva.

## Develop

```bash
pnpm install
pnpm dev
```

Visit http://localhost:3000.

## Build

```bash
pnpm build
pnpm start
```

## Deploy

Pushes to `main` deploy automatically to Vercel at https://krystofoliva.com.
```

- [ ] **Step 8: Commit the scaffold**

```bash
git add -A
git commit -m "chore: scaffold Next.js 15 app with TypeScript and Tailwind v4"
```

---

## Task 2: Configure Tailwind v4 theme tokens + Geist fonts

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace `app/globals.css` with theme tokens for dark/light**

`create-next-app` produced a default `globals.css`. Overwrite it with our zinc-based theme. Tailwind v4 reads the `@theme` block and generates utilities from it; light/dark modes are controlled by a `.dark` class on `<html>` (set by `next-themes`).

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", Menlo, monospace;

  --color-background: #ffffff;
  --color-foreground: #18181b;       /* zinc-900 */
  --color-muted: #71717a;            /* zinc-500 */
  --color-border: #e4e4e7;           /* zinc-200 */
  --color-accent: #3b82f6;           /* blue-500 */
}

.dark {
  --color-background: #09090b;       /* zinc-950 */
  --color-foreground: #f4f4f5;       /* zinc-100 */
  --color-muted: #a1a1aa;            /* zinc-400 */
  --color-border: #27272a;           /* zinc-800 */
  --color-accent: #60a5fa;           /* blue-400, slightly lighter for dark backgrounds */
}

@layer base {
  html {
    color-scheme: light dark;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-sans);
    font-size: 16px;
    line-height: 1.6;
  }

  ::selection {
    background-color: var(--color-accent);
    color: var(--color-background);
  }
}
```

- [ ] **Step 2: Replace `app/layout.tsx` with Geist fonts + minimal shell**

The full theme provider arrives in Task 3. For now, wire up the fonts and the placeholder body so we can verify the styles work.

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krystof Oliva",
  description: "Full-Stack Software Engineer based in Prague.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` is required for `next-themes`, which mutates `<html>` on the client before React hydrates.

- [ ] **Step 3: Replace `app/page.tsx` with a placeholder so we can visually verify styles**

```tsx
export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-semibold">Krystof Oliva</h1>
      <p className="mt-2 text-[color:var(--color-muted)]">
        Full-Stack Software Engineer · Prague
      </p>
    </main>
  );
}
```

- [ ] **Step 4: Run dev server and verify visually**

```bash
pnpm dev
```

Open http://localhost:3000. Expected: name renders in Geist Sans, muted line beneath it. Background is white (light mode default at this stage). Stop the dev server with Ctrl-C.

- [ ] **Step 5: Verify the build still passes**

```bash
pnpm build
```

Expected: build succeeds with no warnings about the new CSS variables.

- [ ] **Step 6: Commit**

```bash
git add app/globals.css app/layout.tsx app/page.tsx
git commit -m "feat: configure Tailwind v4 theme tokens and Geist fonts"
```

---

## Task 3: Add `next-themes` + theme toggle component

**Files:**
- Modify: `app/layout.tsx`
- Create: `components/theme-provider.tsx`
- Create: `components/theme-toggle.tsx`
- Modify: `package.json` (via install)

- [ ] **Step 1: Install `next-themes` and `lucide-react`**

```bash
pnpm add next-themes lucide-react
```

Expected: both packages added to `dependencies` in `package.json`.

- [ ] **Step 2: Create `components/theme-provider.tsx`**

`next-themes`'s `ThemeProvider` is a client component, so we wrap it in our own client-marked module rather than importing it directly into the server-rendered `RootLayout`.

```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

- [ ] **Step 3: Create `components/theme-toggle.tsx`**

```tsx
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)]"
    >
      {/* Render both icons to avoid hydration mismatch; opacity swap once mounted */}
      <Sun className={`h-4 w-4 ${mounted && !isDark ? "block" : "hidden"}`} aria-hidden="true" />
      <Moon className={`h-4 w-4 ${mounted && isDark ? "block" : "hidden"}`} aria-hidden="true" />
      {!mounted && <Sun className="h-4 w-4 opacity-0" aria-hidden="true" />}
    </button>
  );
}
```

The `mounted` guard prevents the icon from flashing the wrong state during hydration (a `next-themes` standard pattern).

- [ ] **Step 4: Wire `ThemeProvider` into `app/layout.tsx`**

Replace the existing `RootLayout` body with the version that wraps children in the provider. Defaults to system preference; `disableTransitionOnChange` prevents jarring color transitions when the user toggles.

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krystof Oliva",
  description: "Full-Stack Software Engineer based in Prague.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Drop the toggle into `app/page.tsx` temporarily to verify it works**

```tsx
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-semibold">Krystof Oliva</h1>
        <ThemeToggle />
      </div>
      <p className="mt-2 text-[color:var(--color-muted)]">
        Full-Stack Software Engineer · Prague
      </p>
    </main>
  );
}
```

- [ ] **Step 6: Run dev server and verify the toggle**

```bash
pnpm dev
```

Open http://localhost:3000. Click the sun/moon icon. Expected:
1. Background and foreground colors flip between light and dark.
2. The icon switches between sun (light mode) and moon (dark mode).
3. Reloading the page preserves the selected theme.

Stop the dev server.

- [ ] **Step 7: Verify the build**

```bash
pnpm build
```

Expected: clean build.

- [ ] **Step 8: Commit**

```bash
git add app/layout.tsx app/page.tsx components/ package.json pnpm-lock.yaml
git commit -m "feat: add next-themes provider and theme toggle"
```

---

## Task 4: Create the typed content module

**Files:**
- Create: `lib/content.ts`

- [ ] **Step 1: Create `lib/content.ts` with all CV data**

Single source of truth for everything that goes on the page. Updating the CV later means editing one file.

```ts
export type Profile = {
  name: string;
  role: string;
  location: string;
  summary: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
    cv: string;
  };
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string; // human-readable, e.g. "Jan 2026"
  end: string;   // human-readable, e.g. "present" or "Dec 2025"
  bullets: string[];
};

export type Education = {
  institution: string;
  program: string;
  bullets: string[];
};

export type Skills = {
  languages: string[];
  frameworks: string[];
  tools: string[];
};

export const profile: Profile = {
  name: "Krystof Oliva",
  role: "Full-Stack Software Engineer",
  location: "Prague, Czech Republic",
  summary:
    "Full-stack engineer with 2+ years shipping production web apps, internal tools, and AI integrations across TypeScript, React/Next.js, Python, and PostgreSQL. Currently completing a BS in Computer Science and Artificial Intelligence at CTU.",
  links: {
    github: "https://github.com/krystofoliva",
    linkedin: "https://linkedin.com/in/krystof-oliva",
    email: "krystof.oliva@gmail.com",
    cv: "/krystof-oliva-cv.pdf",
  },
};

export const experience: Experience[] = [
  {
    company: "The Block",
    role: "Full-Stack Software Engineer",
    location: "Remote",
    start: "Jan 2026",
    end: "present",
    bullets: [
      "Deployed production features and bug fixes for a digital assets media and analytics platform serving 2M monthly users.",
      "Implemented a programmatic link management system across a hybrid PHP/WordPress and Vue/Nuxt stack; automated removal of low-authority and broken links, resulting in a 30% improvement in crawl efficiency and SEO ranking.",
      "Created data import scripts to automate content updates, increasing system reliability and reducing manual overhead for a team of researchers.",
    ],
  },
  {
    company: "Access Protocol",
    role: "Full-Stack Software Engineer",
    location: "Remote",
    start: "Mar 2025",
    end: "Dec 2025",
    bullets: [
      "Engineered end-to-end product features using TypeScript, Next.js, and Python, integrating AI-agent systems that automated complex user workflows and increased feature adoption.",
      "Architected secure authentication flows and optimized PostgreSQL/Supabase queries, reducing API latency by 20% and significantly improving system maintainability.",
      "Developed a Solana token launchpad and Web3-native workflows, supporting the deployment of multiple crypto-assets from implementation to production.",
    ],
  },
  {
    company: "Beach Camps Dubai",
    role: "Founder",
    location: "Dubai",
    start: "Oct 2024",
    end: "Feb 2025",
    bullets: [
      "Founded and scaled an international sports venture in Dubai from 0 to 30+ recurring weekly participants within 4 months, with consistent month-over-month growth.",
      "Developed a custom full-stack booking engine and automated registration system, integrating secure third-party payment gateways to streamline customer acquisition.",
      "Led a cross-functional team of 5 — coaches, social media manager, graphic designer — overseeing the project roadmap and end-to-end service delivery.",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Czech Technical University in Prague",
    program: "BS, Computer Science and Artificial Intelligence",
    bullets: [
      "Thesis: built an LLM-based application using RAG to interpret ICU lung-ventilation data, providing real-time physiological insights for clinical decision support at Vinohrady hospital.",
      "Coursework: Algorithms & Data Structures, Machine Learning, Databases, Operating Systems, Optimization, Discrete Mathematics, Numerical Methods.",
    ],
  },
];

export const skills: Skills = {
  languages: ["TypeScript", "JavaScript", "Python", "PHP", "C", "SQL"],
  frameworks: [
    "React",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Nuxt",
    "Vue",
    "WordPress",
    "SvelteKit",
    "ASP.NET Core",
  ],
  tools: [
    "AWS",
    "Vercel",
    "Supabase",
    "Docker",
    "Orbstack",
    "Git",
    "Claude Code",
    "PostgreSQL",
    "REST APIs",
  ],
};
```

Note: the CV's "Machine LeDatabases" appears to be a typo for "Machine Learning, Databases". The corrected version is in this file. The user can adjust the wording during the spec review.

- [ ] **Step 2: Verify TypeScript is happy**

```bash
pnpm exec tsc --noEmit
```

Expected: no output (i.e., no errors).

- [ ] **Step 3: Commit**

```bash
git add lib/content.ts
git commit -m "feat: add typed content module with CV data"
```

---

## Task 5: Build the `Section` and `IconLink` primitives

**Files:**
- Create: `components/section.tsx`
- Create: `components/icon-link.tsx`

- [ ] **Step 1: Create `components/section.tsx`**

Reusable wrapper that owns the section heading style and vertical rhythm. Every major section on the page passes through this.

```tsx
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-[color:var(--color-border)] py-12">
      <h2
        id={`${id}-heading`}
        className="mb-6 font-mono text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
```

- [ ] **Step 2: Create `components/icon-link.tsx`**

Single anchor primitive used by the hero and footer for the link rows. Accepts a Lucide icon as a prop.

```tsx
import type { LucideIcon } from "lucide-react";

type IconLinkProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  external?: boolean;
};

export function IconLink({ href, label, icon: Icon, external = true }: IconLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noreferrer" } : {};

  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex items-center gap-1.5 text-sm text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)]"
      {...externalProps}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
```

- [ ] **Step 3: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 4: Commit**

```bash
git add components/section.tsx components/icon-link.tsx
git commit -m "feat: add Section and IconLink primitives"
```

---

## Task 6: Build the `Header` component

**Files:**
- Create: `components/header.tsx`

- [ ] **Step 1: Create `components/header.tsx`**

Sticky header with the "KO" mark and theme toggle. Includes a visually-hidden skip-to-content link for keyboard users.

```tsx
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-[color:var(--color-border)] bg-[color:var(--color-background)]/80 backdrop-blur">
      <a
        href="#main"
        className="absolute left-2 top-2 -translate-y-12 rounded-md bg-[color:var(--color-foreground)] px-3 py-1.5 text-sm text-[color:var(--color-background)] transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          aria-label="Back to top"
          className="font-mono text-sm font-medium text-[color:var(--color-foreground)] transition-colors hover:text-[color:var(--color-accent)]"
        >
          KO
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/header.tsx
git commit -m "feat: add sticky header with skip-to-content"
```

---

## Task 7: Build the `Hero` component

**Files:**
- Create: `components/hero.tsx`

- [ ] **Step 1: Create `components/hero.tsx`**

```tsx
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { IconLink } from "@/components/icon-link";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="py-12">
      <h1
        id="hero-heading"
        className="font-semibold tracking-tight text-[color:var(--color-foreground)]"
        style={{ fontSize: "clamp(2.25rem, 6vw, 3rem)", lineHeight: 1.1 }}
      >
        {profile.name}
      </h1>
      <p className="mt-2 text-[color:var(--color-muted)]">
        {profile.role} · {profile.location}
      </p>
      <p className="mt-6 max-w-prose text-[color:var(--color-foreground)]">{profile.summary}</p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
        <IconLink href={profile.links.github} label="GitHub" icon={Github} />
        <IconLink href={profile.links.linkedin} label="LinkedIn" icon={Linkedin} />
        <IconLink href={`mailto:${profile.links.email}`} label="Email" icon={Mail} external={false} />
        <IconLink href={profile.links.cv} label="Download CV" icon={Download} external={false} />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/hero.tsx
git commit -m "feat: add hero with name, summary, and link row"
```

---

## Task 8: Build the `ExperienceItem` component

**Files:**
- Create: `components/experience-item.tsx`

- [ ] **Step 1: Create `components/experience-item.tsx`**

```tsx
import type { Experience } from "@/lib/content";

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <article className="mb-8 last:mb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-medium text-[color:var(--color-foreground)]">
          {item.company}
          <span className="text-[color:var(--color-muted)]"> · {item.role}</span>
        </h3>
        <span className="font-mono text-xs text-[color:var(--color-muted)]">
          {item.start} – {item.end}
        </span>
      </div>
      <ul className="mt-3 space-y-2 text-[color:var(--color-foreground)]">
        {item.bullets.map((bullet, i) => (
          <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[color:var(--color-muted)]">
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/experience-item.tsx
git commit -m "feat: add experience item component"
```

---

## Task 9: Build the `EducationItem` component

**Files:**
- Create: `components/education-item.tsx`

- [ ] **Step 1: Create `components/education-item.tsx`**

```tsx
import type { Education } from "@/lib/content";

export function EducationItem({ item }: { item: Education }) {
  return (
    <article className="mb-6 last:mb-0">
      <h3 className="font-medium text-[color:var(--color-foreground)]">{item.institution}</h3>
      <p className="mt-0.5 text-sm text-[color:var(--color-muted)]">{item.program}</p>
      <ul className="mt-3 space-y-2 text-[color:var(--color-foreground)]">
        {item.bullets.map((bullet, i) => (
          <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[color:var(--color-muted)]">
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/education-item.tsx
git commit -m "feat: add education item component"
```

---

## Task 10: Build the `Skills` component

**Files:**
- Create: `components/skills.tsx`

- [ ] **Step 1: Create `components/skills.tsx`**

Renders the three skill subgroups as inline pill rows with a small label per group.

```tsx
import { skills } from "@/lib/content";

const groups: Array<{ label: string; items: string[] }> = [
  { label: "Languages", items: skills.languages },
  { label: "Frameworks", items: skills.frameworks },
  { label: "Tools & DevOps", items: skills.tools },
];

export function Skills() {
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="mb-2 text-sm text-[color:var(--color-muted)]">{group.label}</p>
          <ul className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-[color:var(--color-border)] px-2 py-0.5 font-mono text-xs text-[color:var(--color-foreground)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/skills.tsx
git commit -m "feat: add skills component with grouped pill rows"
```

---

## Task 11: Build the `Footer` component

**Files:**
- Create: `components/footer.tsx`

- [ ] **Step 1: Create `components/footer.tsx`**

```tsx
import { Github, Linkedin, Mail } from "lucide-react";
import { IconLink } from "@/components/icon-link";
import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] py-8">
      <div className="flex flex-wrap items-center justify-between gap-y-3 text-sm text-[color:var(--color-muted)]">
        <p>© {new Date().getFullYear()} Krystof Oliva</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <IconLink href={profile.links.github} label="GitHub" icon={Github} />
          <IconLink href={profile.links.linkedin} label="LinkedIn" icon={Linkedin} />
          <IconLink href={`mailto:${profile.links.email}`} label="Email" icon={Mail} external={false} />
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
pnpm exec tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/footer.tsx
git commit -m "feat: add footer with copyright and contact row"
```

---

## Task 12: Compose the page in `app/page.tsx`

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace `app/page.tsx` with the full composition**

```tsx
import { EducationItem } from "@/components/education-item";
import { ExperienceItem } from "@/components/experience-item";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Skills } from "@/components/skills";
import { education, experience } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-2xl px-6">
        <Hero />
        <Section id="experience" title="Experience">
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} />
          ))}
        </Section>
        <Section id="education" title="Education">
          {education.map((item) => (
            <EducationItem key={item.institution} item={item} />
          ))}
        </Section>
        <Section id="skills" title="Skills">
          <Skills />
        </Section>
      </main>
      <div className="mx-auto max-w-2xl px-6">
        <Footer />
      </div>
    </>
  );
}
```

- [ ] **Step 2: Run the dev server and walk the page**

```bash
pnpm dev
```

Open http://localhost:3000. Verify:
1. Header is sticky and shows "KO" + theme toggle.
2. Hero shows name, role, location, summary, and four link icons.
3. Experience section lists The Block, Access Protocol, Beach Camps Dubai with bullets.
4. Education section shows CTU + thesis description.
5. Skills section shows three groups of pills.
6. Footer at the bottom with copyright and contact row.
7. Theme toggle flips both directions; colors look correct in each.
8. Skip-to-content link appears when you Tab from the address bar.
9. Resize the window to 375px wide — layout doesn't break, hero name scales down.

Stop the dev server.

- [ ] **Step 3: Run `pnpm build`**

```bash
pnpm build
```

Expected: build succeeds, output reports a single static route at `/`.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: compose homepage with all sections"
```

---

## Task 13: SEO metadata, OG image, robots, sitemap, favicon

**Files:**
- Modify: `app/layout.tsx`
- Create: `app/opengraph-image.tsx`
- Create: `app/robots.ts`
- Create: `app/sitemap.ts`
- Create: `app/icon.svg` (favicon — Next.js convention)

- [ ] **Step 1: Expand `metadata` in `app/layout.tsx`**

Replace the existing minimal `metadata` export with a richer version. Keep the rest of the file intact.

```tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://krystofoliva.com"),
  title: {
    default: "Krystof Oliva — Full-Stack Software Engineer",
    template: "%s · Krystof Oliva",
  },
  description:
    "Full-Stack Software Engineer based in Prague. 2+ years shipping production web apps, internal tools, and AI integrations.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://krystofoliva.com",
    title: "Krystof Oliva — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer based in Prague. 2+ years shipping production web apps, internal tools, and AI integrations.",
    siteName: "krystofoliva.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krystof Oliva — Full-Stack Software Engineer",
    description: "Full-Stack Software Engineer based in Prague.",
  },
  robots: { index: true, follow: true },
};
```

- [ ] **Step 2: Create `app/opengraph-image.tsx`**

Auto-generates a 1200×630 OG image at build time. Pure JSX → PNG via `next/og`.

```tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Krystof Oliva — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: "-0.02em" }}>Krystof Oliva</div>
        <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 16 }}>
          Full-Stack Software Engineer · Prague
        </div>
        <div style={{ fontSize: 24, color: "#3b82f6", marginTop: 80, fontFamily: "monospace" }}>
          krystofoliva.com
        </div>
      </div>
    ),
    size,
  );
}
```

- [ ] **Step 3: Create `app/robots.ts`**

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://krystofoliva.com/sitemap.xml",
  };
}
```

- [ ] **Step 4: Create `app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://krystofoliva.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

- [ ] **Step 5: Create `app/icon.svg`**

Minimalist "KO" mark used as the browser favicon. Next.js auto-detects `app/icon.svg`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#09090b"/>
  <text x="16" y="22" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16" font-weight="600" text-anchor="middle" fill="#f4f4f5">KO</text>
</svg>
```

- [ ] **Step 6: Build to verify the OG image generator + sitemap + robots compile**

```bash
pnpm build
```

Expected: build succeeds. Output mentions `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, `/icon.svg` as routes.

- [ ] **Step 7: Smoke-test the OG image**

```bash
pnpm start &
sleep 2
curl -I http://localhost:3000/opengraph-image
```

Expected: `HTTP/1.1 200 OK` and `Content-Type: image/png`. Stop the server (`kill %1` or `lsof -ti:3000 | xargs kill`).

- [ ] **Step 8: Commit**

```bash
git add app/layout.tsx app/opengraph-image.tsx app/robots.ts app/sitemap.ts app/icon.svg
git commit -m "feat: add SEO metadata, OG image, robots, sitemap, favicon"
```

---

## Task 14: Add the CV PDF placeholder

**Files:**
- Create: `public/krystof-oliva-cv.pdf`

- [ ] **Step 1: Add a placeholder PDF**

The user will replace this with the real PDF before launch. The placeholder ensures the "Download CV" link doesn't 404 in development.

If the user already has a PDF ready, skip the placeholder generation and copy the real file:

```bash
# If real PDF available:
cp /path/to/real-cv.pdf public/krystof-oliva-cv.pdf
```

Otherwise, generate a one-page placeholder PDF using macOS's built-in tools:

```bash
mkdir -p public
cat > /tmp/cv-placeholder.txt <<'EOF'
Krystof Oliva — CV
Placeholder. Replace public/krystof-oliva-cv.pdf with the real document before launch.
EOF
cupsfilter -i text/plain /tmp/cv-placeholder.txt > public/krystof-oliva-cv.pdf 2>/dev/null
```

If `cupsfilter` is unavailable, use `textutil` to produce a PDF from RTF:

```bash
echo "Krystof Oliva — CV (placeholder)" > /tmp/cv-placeholder.txt
textutil -convert rtf /tmp/cv-placeholder.txt -output /tmp/cv-placeholder.rtf
textutil -convert pdf /tmp/cv-placeholder.rtf -output public/krystof-oliva-cv.pdf
```

- [ ] **Step 2: Verify the file exists and is non-empty**

```bash
ls -lh public/krystof-oliva-cv.pdf
```

Expected: file present, > 0 bytes.

- [ ] **Step 3: Run dev server and click the "Download CV" link**

```bash
pnpm dev
```

Open http://localhost:3000, click "Download CV". Expected: the browser opens or downloads the PDF. Stop the dev server.

- [ ] **Step 4: Commit**

```bash
git add public/krystof-oliva-cv.pdf
git commit -m "feat: add placeholder CV PDF"
```

---

## Task 15: Add Vercel Web Analytics

**Files:**
- Modify: `app/layout.tsx`
- Modify: `package.json` (via install)

- [ ] **Step 1: Install `@vercel/analytics`**

```bash
pnpm add @vercel/analytics
```

- [ ] **Step 2: Add the `<Analytics />` component to `app/layout.tsx`**

Inside the `<body>`, after the `ThemeProvider`'s closing tag, mount the analytics component. The full updated `RootLayout` body:

```tsx
import { Analytics } from "@vercel/analytics/next";
// ... other imports unchanged

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify the build**

```bash
pnpm build
```

Expected: clean build. The analytics package is no-op in dev and on non-Vercel hosts.

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx package.json pnpm-lock.yaml
git commit -m "feat: add Vercel Web Analytics"
```

---

## Task 16: Final verification + Lighthouse audit

**Files:**
- None (verification task)

- [ ] **Step 1: Run a clean build**

```bash
rm -rf .next
pnpm build
```

Expected: build succeeds. Note the bundle sizes — the page should be under 100kB First Load JS.

- [ ] **Step 2: Start the production server**

```bash
pnpm start
```

The server runs on http://localhost:3000.

- [ ] **Step 3: Run Lighthouse against the production build**

In a new terminal (leave `pnpm start` running):

```bash
pnpm dlx lighthouse http://localhost:3000 --output=json --output=html --output-path=./.lighthouse --only-categories=performance,accessibility,best-practices,seo --form-factor=mobile --chrome-flags="--headless"
```

Expected: writes `.lighthouse.report.html` and `.lighthouse.report.json`. Open the HTML and confirm:
- Performance ≥ 95
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO ≥ 95

If any category scores below 95, read the audit findings and fix the highlighted items before continuing. Common causes:
- Missing `alt` text on icons → add `aria-hidden="true"` (already done in components above; verify).
- Insufficient color contrast → bump muted text color.
- Missing meta description → already in `metadata` in Task 13; verify it's present.

- [ ] **Step 4: Stop the server and remove the audit artifacts**

```bash
# In the terminal running `pnpm start`, hit Ctrl-C
rm -rf .lighthouse.report.html .lighthouse.report.json
```

- [ ] **Step 5: Add Lighthouse artifacts to .gitignore**

```bash
echo "" >> .gitignore
echo "# Lighthouse" >> .gitignore
echo ".lighthouse*" >> .gitignore
```

- [ ] **Step 6: Manual cross-browser smoke test**

Run `pnpm dev` and open the site in:
- Safari (or your default browser)
- A mobile viewport (Chrome DevTools device emulation, iPhone 13)

Confirm:
- Theme toggle works in both.
- Hero name scales gracefully on mobile.
- All link rows wrap rather than overflow.

Stop the dev server.

- [ ] **Step 7: Commit any fixes + the .gitignore update**

```bash
git add -A
git commit -m "chore: lighthouse pass and gitignore updates"
```

---

## Task 17: Deploy to Vercel + connect domain

**Files:**
- None (external infrastructure task)

This task is performed by the user interactively because it touches GitHub, Vercel, and DNS at the registrar — shared external state outside the agent's blast radius.

- [ ] **Step 1: Create a public GitHub repository**

The user runs in their browser:
1. Go to https://github.com/new.
2. Repository name: `portfolio-website` (or the user's preference).
3. Public.
4. Do **not** initialize with a README, license, or `.gitignore` — the local repo already has these.

- [ ] **Step 2: Push the local repo**

The user, in the terminal:

```bash
git remote add origin git@github.com:krystofoliva/portfolio-website.git
git push -u origin main
```

Expected: push succeeds.

- [ ] **Step 3: Import to Vercel**

The user:
1. Go to https://vercel.com/new.
2. Import the GitHub repo.
3. Framework preset: Next.js (auto-detected).
4. No environment variables required.
5. Click "Deploy".

Expected: first deploy completes in ~1–2 minutes. Vercel issues a `*.vercel.app` URL. Smoke-test it.

- [ ] **Step 4: Attach `krystofoliva.com`**

The user:
1. In the Vercel project, open Settings → Domains.
2. Add `krystofoliva.com` and `www.krystofoliva.com`.
3. Vercel displays the DNS records to set at the registrar (typically: an A record `@ → 76.76.21.21` and a CNAME `www → cname.vercel-dns.com`).
4. Apply those records at the domain registrar's DNS panel.
5. Wait for Vercel to verify (usually 5–60 minutes once DNS propagates).

- [ ] **Step 5: Smoke-test the live site**

Once Vercel reports the domain as verified:
1. Open https://krystofoliva.com — confirm the site loads.
2. Open https://www.krystofoliva.com — confirm it redirects to the apex (Vercel default).
3. Click each link in the hero — GitHub, LinkedIn, mailto, CV download.
4. Toggle the theme; reload the page; confirm the theme persists.
5. Test on a phone via real cellular network.

- [ ] **Step 6: Replace the placeholder CV**

If the placeholder PDF from Task 14 is still in place:

```bash
cp /path/to/real-krystof-oliva-cv.pdf public/krystof-oliva-cv.pdf
git add public/krystof-oliva-cv.pdf
git commit -m "chore: update CV PDF for launch"
git push
```

Vercel auto-deploys the change.

---

## Self-Review Notes

1. **Spec coverage:**
   - Goal / audience / positioning → reflected in the hero summary (Task 7) and content module (Task 4). ✓
   - Stack → Tasks 1–3, 15. ✓
   - Page structure (header, hero, experience, education, skills, footer) → Tasks 6–12. ✓
   - Visual system (colors, typography, motion) → Task 2 globals + per-component classes. ✓
   - Accessibility (skip link, focus rings, semantic landmarks, aria-labels) → Tasks 6, 5, 3 (toggle aria-label). ✓
   - Content model → Task 4. ✓
   - Repo layout → matches the spec's tree exactly. ✓
   - SEO + OG image + robots + sitemap → Task 13. ✓
   - Deployment → Task 17. ✓
   - Lighthouse target → Task 16. ✓
2. **Placeholder scan:** No "TBD"/"TODO". The CV PDF is explicitly a placeholder with a documented replacement step in Task 17. ✓
3. **Type consistency:** `Experience` / `Education` / `Skills` / `Profile` types defined in Task 4 are used unchanged in Tasks 7, 8, 9, 10, 11. Component prop names (`item`) consistent across `ExperienceItem` and `EducationItem`. ✓
