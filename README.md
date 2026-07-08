# Chamikara Bandara — Portfolio

A dark, animated 3D portfolio for a QA Engineer. The whole site is built around
one idea: **your career as a passing test suite.** It loads by "running the test
suite," sections read like `describe()` blocks, skills render as a coverage
report, and scroll reveals fire a blue "pass" tick. Palette: electric blue
(#2563EB) on dark slate (#1E293B / #0F172A) with light ink (#F8FAFC).

## Stack

- **React + TypeScript + Vite**
- **Framer Motion**: entrance reveals, stagger, magnetic buttons, parallax, scroll progress, SVG draw-on
- **react-three-fiber + three.js**: the hero wireframe object and the Testing 101 extruded 3D logo (both lazy-loaded)
- **Lenis**: inertial smooth scroll
- Bespoke CSS design system (no UI framework) with a QA test-runner theme

Only one WebGL context is kept alive at a time (the hero scene unmounts when it
scrolls away), and the 3D logo is built from light primitive geometry so it
renders reliably without image textures.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # type-checks, then bundles to dist/
npm run preview    # serve the production build
```

## Where things live

| Area | File |
| --- | --- |
| All résumé content (single source of truth) | `src/data/content.ts` |
| Design tokens / theme | `src/index.css` (`:root`) |
| Signature loader | `src/components/Preloader.tsx` |
| 3D hero scene | `src/components/Scene3D.tsx` |
| Testing 101 3D logo + scene | `src/components/Testing101.tsx`, `src/components/Logo3D.tsx` |
| Logo assets (themed SVG, nav icon, PNG) | `public/testing101*.svg`, `public/testing101.png` |
| Custom cursor | `src/components/Cursor.tsx` |
| Sections | `src/components/{Hero,Testing101,About,Experience,Skills,Projects,Certifications,Journey,Contact}.tsx` |

## Editing content

Everything shown on the page — projects, skills, certs, experience, links —
comes from `src/data/content.ts`. Change it there and every section updates.
Swap the portrait by replacing `public/dp.jpeg`; the downloadable résumé is
`public/Chamikara_Bandara_Resume.pdf`.

## Accessibility & performance

- Respects `prefers-reduced-motion` (loader resolves instantly, 3D freezes, no parallax).
- Keyboard focus is always visible; custom cursor only activates on fine pointers.
- three.js is code-split into its own chunk and loaded lazily, so first paint isn't blocked.
# chamikara-portfolio
