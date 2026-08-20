# Nompumelelo Komo — Construction Portfolio

A personal portfolio website for Nompumelelo Komo, a Construction Graduate. Presents a home page with a hero introduction, an about section, technical and soft skills, education and certificates, work experience, and contact details, plus a working contact form.

## Tech Stack

- [TanStack Start](https://tanstack.com/start) (React 19, TanStack Router)
- Vite 7
- Tailwind CSS 4
- Content Collections (type-safe Markdown for education and work experience)
- Netlify Forms for the contact form
- Deployed on Netlify

## Project Structure

- `src/routes/index.tsx` — the single-page portfolio (hero, about, skills, education, certificates, experience, contact)
- `src/routes/contact.tsx` — dedicated contact form page
- `content/education/` — education history entries (Markdown, read via Content Collections)
- `content/jobs/` — work experience entries (Markdown, read via Content Collections)
- `public/contact.html` — static skeleton so Netlify detects the contact form at build time

## Running Locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Editing Content

- Update personal details, skills, and certificates directly in `src/routes/index.tsx`.
- Add or edit work experience by adding Markdown files to `content/jobs/`.
- Add or edit education entries by adding Markdown files to `content/education/`.
