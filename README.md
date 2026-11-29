# Neurospicy — proof of concept

React + React Router site built from the **Responsive Web** page of the
"Neurospicy Info Web" Figma file (Small and Large frames).

```sh
npm install
npm run dev      # http://localhost:5173/neurospicy/
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

## Hosting (GitHub Pages)

The site is served from `https://<username>.github.io/neurospicy/`.

- **Deploys:** `.github/workflows/deploy.yml` lints, builds and publishes `dist/` on every push
  to `main`. One-time setup on GitHub: **Settings › Pages › Build and deployment › Source:
  GitHub Actions**.
- **Subfolder:** `base: '/neurospicy/'` in `vite.config.ts` prefixes asset URLs; React Router's
  `basename` reads the same value. If the repo is renamed, change `base` only.
- **Deep links / refresh:** the build copies `index.html` to `404.html`, so GitHub serves the app
  for routes like `/neurospicy/adhd/impulsivity` and React Router renders the page.
- **Files in `public/`:** reference them with `publicUrl('media/clip.mp4')` from
  `src/content/topics.ts` so the subfolder prefix is added.

## How it maps to Figma

| Figma | Code |
| --- | --- |
| `layout` variables (small / large / Paper modes) | `src/styles/tokens.css` — large mode applies at ≥ 768px; Paper mode is the `.layout-paper` class (print worksheets) |
| `color-codes` modes (ADHD, Autism, …) | `data-theme` attribute → `--primary-color` / `--secondary-color` |
| `Localization` variables (en / es) | `src/i18n/strings.ts` (extra keys not yet in Figma are marked **ADDED**) |
| `authenticated` variable | mock sign-in in `src/state/AppState.tsx` (localStorage, no backend) |
| print-worksheets, print-notes + print-button-tray | `src/pages/PrintWorksheetsPage.tsx` (12 landscape Letter worksheets), `src/pages/PrintNotesPage.tsx`, `src/components/PrintTray.tsx` |
| `show-splash` variable + splash--lottie | `src/components/Splash.tsx` overlay, plays `src/assets/lottie/splash.json` (player loads only when shown) |
| Header, section-header, section-lead, section, reading-list, image, footer, MENU-LIST | `src/components/` |
| Topic / trait content | `src/content/topics.ts` |

## Routes

`/` · `/:topic` (adhd, executive-function, dyslexia, autism, dyspraxia, dyscalculia, tourettes) ·
`/:topic/:trait` · `/search?q=` · `/notes` · `/notes/new` · `/notes/:id/edit` · `/notes/print` · `/worksheets` · `/sign-in` · `/account` · `/about`

## Known gaps

- **Videos:** Figma can't export video fills, so the Impulsivity and Attention pages show the
  poster frame only. Put the clips in `public/media/` and set `src: publicUrl('media/…')` on the
  media entries in `src/content/topics.ts`.
- Sign-in, notes and account deletion are local-only (localStorage) for the proof of concept.
