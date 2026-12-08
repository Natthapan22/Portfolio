# Natthapan Jankaitong: Portfolio (v3)

Interactive developer portfolio: soft-minimal editorial pages with a dark 3D hero.

**Stack:** Vite 8 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Three.js + React Three Fiber + drei · React Router 7 (HashRouter) · Lenis (smooth scroll) · Lucide icons. Self-hosted fonts: Instrument Serif, Inter, JetBrains Mono, Sarabun (Thai name).

## Pages (hash routes, so they work on GitHub Pages without server rewrites)

| Route | Page |
|---|---|
| `#/` | Home: 3D hero, intro, featured project, delivery pipeline |
| `#/about` | About: background, counters, interests, timeline |
| `#/skills` | Skills: 6 interactive categories with evidence tags |
| `#/projects` | Projects: filterable gallery + detail modal |
| `#/projects/:slug` | Project detail page |
| `#/experience` | Journey: milestones strip + career timeline |
| `#/contact` | Contact: links + mailto form |

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # outputs ./dist
npm run preview
```

## Content (edit these, not the components)

All content lives in `src/data/`:

- `profile.ts`: personal info, stats, interests, **contact** (email, phone, GitHub, Line, LinkedIn)
- `skills.ts`: skill categories. No self-rated levels; optional evidence tags (`SuperSix`, `Internship`, `Coursework`, `Hands-on`)
- `projects.ts`: projects, categories, links, thumbnails
- `experience.ts`: work, education and the combined journey timeline

### Placeholders to replace

Anything wrapped in `placeholder(...)` (see `src/data/placeholder.ts`) shows a dashed **Placeholder** badge in the UI.
Search for `placeholder(` to find them all:

- LinkedIn URL (`profile.ts`)
- Project thumbnails for all 4 projects (generated cover art for now). Put images in `src/assets/` and import them, or use a URL
- GitHub repo links for all 4 projects
- Live demo links for the chatbot, customer-data app and this portfolio (SuperSix Shop links to supersix-shop.com)

After the first deploy, also set `og:image` in `index.html` to the absolute URL of `og.png`.

## Behaviour notes

- The hero is a procedurally built brilliant-cut diamond (`src/three/diamondGeometry.ts`) rendered with drei's `MeshRefractionMaterial` against a studio environment generated in code (no downloads). It spins slowly, tilts toward the pointer and has lilac sparkles.
- 3D hero is lazy-loaded (separate chunk) after first paint, paused when off-screen, and replaced by a static SVG diamond when WebGL is unavailable or the visitor prefers reduced motion.
- Reduced motion also disables Lenis, the custom cursor, magnetic and tilt effects, and shortens the loader.
- The contact form has no backend: it validates, then opens the visitor's email app with a pre-filled message. It never claims a message was "sent".

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`.

1. Create the repo and push to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Site: `https://natthapan22.github.io/<repo>/`. `base: './'` + HashRouter means any repo name works.

## Photos (`src/assets/`)

| File | Where | Treatment |
|---|---|---|
| `hero.webp` (white t-shirt) | Home, intro section | main portrait, parallax + tilt |
| `about-main.webp` (white t-shirt, wider crop) | About | main portrait |
| `journey-night.webp` (night, suit, flowers) | Journey, beside the Dec 2025 milestone | small rotated card with parallax |
| `contact-duotone.webp` (night, side view) | Contact header (desktop only) | navy → lilac duotone, soft fade |
