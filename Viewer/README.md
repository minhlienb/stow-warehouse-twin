# Stow — build log

All times VNT (UTC+07:00). Static viewer, one scene, three camera presets.

## 2026-11-27

| Time | What appeared |
|---|---|
| ~16:30 | CSS replaced by Tailwind v4 (`@tailwindcss/vite`); `index.css` reduced to one `@import`; the view dropdown styled with utility classes |
| ~16:50 | `src` reorganised into `camera/`, `scene/`, `ui/`; geometry constants moved to `scene/dimensions.ts`, shared materials to `scene/materials.ts`; simulation module removed — scene is static |
| ~17:20 | `CameraRig` separated from `App`; presets live in `camera/presets.ts` (`createCameras`, `applyPreset`) |
| 17:46 | First production deployment of `dist` (source: `cli`) → `https://stow3d.vercel.app` |
| 17:47 | Public repo created: `github.com/minhlienb/stow-warehouse-twin`; first commit `f42b694` |
| 17:51 | First git-triggered deployment → **error**: project `rootDirectory` unset, build ran at repo root where no `package.json` exists |
| 17:52 | Project patched to `rootDirectory: Viewer`; redeploy of the same commit → ready |
| 17:55 | Commit `d7b308f` (debug probe removed) deployed by git alone → ready (pipeline proven end to end) |
| 18:05 | Commit `90e1c06`: cache policy in `vercel.json` → `/assets/*` immutable 1 year, `/` and `/index.html` `max-age=0, must-revalidate`; both verified with response headers |
| 18:22 | Commit `3362495`: rack rebuilt with braced upright frames (posts, horizontal and diagonal lacing) plus a beam pair per tier |
| 18:24 | Commit `4efb351`: pallets built from deck boards, stringers and bottom boards instead of a solid slab |
| 18:27 | Commit `8bd2e51`: beam colour matched to the uprights; full-width shelf surface resting on the beam pair; pallets sit on that surface |
## Screenshots

Captured 2026-12-01 from the dev server (`http://localhost:5179`), Symbotic-style layout: 3 levels × 8 robot aisles × transfer decks, bank of 3 lifts, inbound/outbound ports, 5-bot shared fleet, ~1.7k cases instanced.

| Overview | Top (ortho) | Aisle (SymBot view) |
|---|---|---|
| ![Overview](public/screenshots/overview.webp) | ![Top](public/screenshots/top.webp) | ![Aisle](public/screenshots/aisle.webp) |

## Current state

- Site: `https://stow3d.vercel.app` — production deployment from git, `main` branch
- Repo: `github.com/minhlienb/stow-warehouse-twin` (public)
- Not in the repo: `docs/SPEC.md` (pending decision)
