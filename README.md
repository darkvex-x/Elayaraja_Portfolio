# Elayaraja G — Developer Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, and **TypeScript**.

## Highlights

- **Dark + Mint Design System**: Unified `#0a0a0a` base with `#00ffcc` accent tokens wired via Tailwind v4 `@theme inline`.
- **Interactive Hero**: Parallax starfield canvas (respects `prefers-reduced-motion`), rotating tagline phrases, and a typed terminal profile card.
- **Navigation**: Spring-smoothed scroll progress bar, active section scroll-spy, skip-to-content link, and responsive mobile drawer.
- **Sections**:
  - Tech stack marquee strip
  - About with animated stat counters and core focus list
  - Balanced 6-card Skills grid with category icons
  - Selected Work cards with spotlight hover and accessible expandable case studies (`Problem`, `Idea`, `Built`, `Role`, `Result`)
  - Scroll-linked "How I Build" workflow timeline
  - Vertical Journey timeline
  - Contact section with magnetic CTA button
- **SEO**: Generated Open Graph image (`opengraph-image.tsx`), `robots.ts`, `sitemap.ts`, and full metadata/viewport configuration.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `pnpm dev` — Start the development server
- `pnpm build` — Create a production build
- `pnpm start` — Start the production server
- `pnpm lint` — Run ESLint

## Customization

All personal info, skills, projects, workflow steps, and journey entries live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
