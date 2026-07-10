# Developer Portfolio

A dark, IDE-inspired developer portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Design concept

The whole site is framed as a code editor: the hero is a "profile.ts" file that types itself out, the experience section reads like `git log`, and the contact form is a terminal command. Palette is deep charcoal-navy with an indigo/amber accent pair — not the generic near-black/neon-green look you see everywhere.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize it — start here

**`lib/data.ts`** is the only file you need to touch to make this yours. It holds:
- Your name, role, tagline, location, email, resume link, social links
- Stats, bio paragraphs
- Skills grouped by category
- Projects (title, description, tech, links, accent color)
- Work experience (styled as commits)

Drop your resume PDF into `public/resume.pdf` to make the "Resume" button work.

## Structure

```
app/
  layout.tsx      → fonts + metadata
  page.tsx        → assembles all sections
  globals.css     → theme tokens, scrollbar, selection, reduced-motion
components/
  Nav.tsx         → sticky editor-tab style nav
  Hero.tsx        → typewriter code-editor hero (signature element)
  About.tsx       → bio + stats
  Skills.tsx      → categorized skill tags
  Projects.tsx    → project grid
  Experience.tsx  → git-log style timeline
  Contact.tsx     → terminal-style contact form
  Footer.tsx
lib/data.ts       → all editable content
```

## Notes

- Animations respect `prefers-reduced-motion`.
- Fonts (Space Grotesk / Inter / JetBrains Mono) load via `next/font/google` and require network access at build time.
- Deploy for free on [Vercel](https://vercel.com/new) — connect the repo and it just works.
