# Nikhil Yadav — Portfolio

Personal portfolio built with **Next.js 15**, **React 19**, **Tailwind CSS 4**, **Framer Motion**, and **Lenis**.

Designed around a dark charcoal and amber palette with an architectural intro loader, scroll-linked hero transitions, a horizontal project showcase, and an interactive tech stack index.

## Sections

- **Intro Loader** — SVG blueprint wordmark (`nikhil.`) with a curtain lift on page load, `Skip` button / `Esc` dismissal, and `prefers-reduced-motion` support.
- **Hero** — Orbital Canvas 2D starfield (HiDPI-scaled, pauses off-screen), hue-shifted black hole horizon video, and scroll transition into a direct contact prompt.
- **About** — Portrait card with subtle 3D tilt, quick project stats, and keyboard-accessible focus tabs (`Full-Stack`, `AI & Vision`, `UI & Motion`).
- **Projects** — Desktop pinned horizontal deck with progress controls, `←`/`→` keyboard navigation, lazy-loaded animated WebP previews on hover, and a native `<dialog>` case-study modal. Stacks vertically on mobile.
- **Tech Stack** — Filterable, hairline-ruled index of 26 tools with a sticky live inspector on desktop and inline detail panels on mobile. Links tools back to the projects that use them.
- **Contact & Footer** — Scroll-driven outro transition, direct `mailto:` link, one-click email copy, and social/resume links. Clicking **Contact** in the navbar jumps straight to the links.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19
- **Styling:** Tailwind CSS 4, `clsx`, `tailwind-merge`, `class-variance-authority`
- **Motion & Scroll:** Framer Motion, Lenis
- **Icons:** Lucide React, React Icons, Simple Icons
- **Fonts:** Inter, Bricolage Grotesque, Playfair Display, Geist Mono (via `next/font/google`)

## Project Structure

```text
app/
  layout.js               # Fonts, metadata, Open Graph, root layout
  page.js                 # Section layout, Lenis smooth scroll, navigation handling
  globals.css             # Theme tokens, dialog styles, scrollbars, focus states
  not-found.js            # Custom 404 page
  robots.ts               # Search crawler rules
  sitemap.ts              # Generated sitemap

components/
  contexts/
    NavigationContext.js  # Active section and smooth-scroll navigation state
  hero/
    CosmicHorizon.js      # Black hole horizon video & dome transition
    WarpStarfield.js      # Orbital Canvas 2D starfield
  page/
    Navbar.js             # Floating desktop nav & mobile drawer
    Hero.js               # Hero states & CTAs
    About.js              # About section & focus tabs
    Projects.js           # Projects section wrapper
    HorizontalFeaturedWork.js  # Project deck, mobile stack & case-study modal
    TechStack.js          # Tool index & live inspector
    ContactSection.js     # Outro sequence, contact links & footer
  ui/
    ArchitecturalLoader.js     # Intro blueprint loader & curtain
    ScrollProgressButton.js    # Mobile top bar & desktop scroll-progress button

data/
  portfolio.js            # Single source of truth for identity, projects, stack & about copy
  RecentProjects.js       # Mapper used by the Projects section

lib/
  utils.ts                # Tailwind class helper (cn)

public/
  coder.webp              # About portrait artwork
  resume.pdf              # Resume PDF
  projects/               # Project screenshots & lazy-loaded animated WebP previews
  tech_svg/               # Custom SVG tech logos
  videos/                 # Black hole background video (WebM / MP4)
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

- `npm run dev` — Start the development server
- `npm run dev:turbo` — Start the development server with Turbopack
- `npm run build` — Build for production
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint

## Contact

- Email: `nikhil.2202yadav@gmail.com`
- GitHub: [github.com/Nikhil-Yadav15](https://github.com/Nikhil-Yadav15)
- LinkedIn: [linkedin.com/in/nikhil-yadav-593a98321](https://linkedin.com/in/nikhil-yadav-593a98321/)
