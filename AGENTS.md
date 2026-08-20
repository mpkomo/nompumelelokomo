# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A single-page personal portfolio for Nompumelelo Komo (Construction Graduate), built with TanStack Start and deployed on Netlify. All resume-style sections (about, skills, education, certificates, experience) live on the home page; a separate page hosts the contact form.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Forms | Netlify Forms |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── content
│   ├── education
│   │   ├── matric.md                     # Secondary school entry
│   │   └── national-diploma-building.md  # Tertiary education entry
│   └── jobs
│       ├── administrative-assistant.md
│       └── customer-service-representative.md
├── public
│   ├── contact.html          # Static contact form skeleton for Netlify Forms build-time detection
│   ├── favicon.ico
│   └── headshot-on-white.jpg
├── src
│   ├── components/ui/        # Card, Badge, Checkbox, HoverCard, Separator (Radix + Tailwind)
│   ├── lib/utils.ts           # cn() helper
│   ├── routes
│   │   ├── __root.tsx         # Root layout: sticky nav header, fonts, meta
│   │   ├── index.tsx          # Home page: hero, about, skills, education, certificates, experience, contact
│   │   └── contact.tsx        # Contact form page (Netlify Forms via AJAX)
│   ├── router.tsx
│   └── styles.css             # Tailwind imports, fonts, construction-themed CSS variables
├── content-collections.ts     # Zod schemas for jobs and education frontmatter
├── netlify.toml
└── vite.config.ts
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:
- `__root.tsx` - Root layout wrapping all pages, includes the sticky navigation header
- `index.tsx` - Route for `/`, the full one-page portfolio
- `contact.tsx` - Route for `/contact`, the contact form

### Content Collections

- `jobs` — jobTitle, company, location, startDate, endDate, summary, tags, content
- `education` — school, summary, startDate, endDate, tags, content

Edit or add Markdown files in `content/jobs/` and `content/education/` to update work history and education without touching component code.

### Netlify Forms

The contact form in `src/routes/contact.tsx` submits via AJAX (`fetch` to `/contact.html`) because Netlify's build-time form scanner cannot see client-rendered React forms. `public/contact.html` is a hidden static form with matching field names that lets Netlify register the form at build time. Keep the two in sync if fields change.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs and education frontmatter |
| `styles.css` | Tailwind imports, Google Fonts import, CSS custom properties (oklch colors), blueprint/hazard decorative utilities |

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes, theme tokens driven by CSS variables in `styles.css`
- Display headings use the `font-display` class (Big Shoulders Display); body copy uses Archivo
- `cn()` helper for conditional class merging

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation of content frontmatter

## Non-Obvious Decisions

- The original scaffold template included a blog and a separate projects/resume page; those were removed since this is a single-subject portfolio site and the requested sections (about, skills, education, certificates, experience, contact) fit naturally on one home page.
- Work experience entries use a placeholder `company` field ("Add company name") since specific employer names weren't provided — update `content/jobs/*.md` with real employer details.
