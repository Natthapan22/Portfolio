# Natthapan Jankaitong: Portfolio

Personal portfolio for a TypeScript-focused Full Stack Developer with a growing infrastructure / IT-support background.

**Stack:** Vite 8 · React 19 · TypeScript · Tailwind CSS 4 · self-hosted fonts (Inter, JetBrains Mono, Sarabun via Fontsource). Static output, deployable to GitHub Pages. English by default with a Thai toggle (EN / TH, remembered in localStorage).

**Sections:** Hero · About · Skills · Experience · Projects · Infrastructure & IT support · Education · Contact.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # outputs ./dist
npm run preview
```

## Content

All copy (EN + TH) is in [`src/content.ts`](src/content.ts). Photos are in `src/assets/`. Every claim is taken from the English CV, the university transcript, or facts supplied by the owner. Nothing is invented. Items marked **Learning** on the Infrastructure section are study / early-stage topics, not claimed experience.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`.

1. Create the repo (e.g. `portfolio`), push this code to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The site appears at `https://natthapan22.github.io/<repo>/` (or at `https://natthapan22.github.io/` if the repo is named `natthapan22.github.io`).

`vite.config.ts` uses `base: './'`, so asset paths work under any sub-path. For link previews, change the `og:image` meta in `index.html` to the absolute URL of `og.png` after the first deploy.
