# STRAT 401 Study Site

A personal study site for BYU STRAT 401 (Foundations of Strategy), Fall 2026.

Live at https://kimballjh11.github.io/strat401-study/

The site is the full-course framework walkthrough (`public/401/midterm-walkthrough.html`; the file keeps its original name), covering Sessions 1–27: §1–§9 in midterm study-guide order, then §10–§18 for the second half. `src/App.tsx` shows that page full-window.

Course materials are shared here only with classmates who already have access to them, with the professor's permission.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
```

## Build

```bash
npm run build        # type-check, then build to dist/
```

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/pages.yml`).
