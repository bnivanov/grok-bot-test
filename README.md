# Design History Atlas

A visually ambitious site on the history of web and digital design. This repository is the **first engineering slice**: project foundation, frozen information architecture, empty-but-valid data contracts, and a GitHub Pages deploy path.

It is **not** a finished Three.js museum and it does **not** invent historical schools to fill gaps.

**Honesty line:** v1 is globally *aimed* — strong packs + labeled stubs.

Canonical product brief: [`docs/ACCEPTED_BRIEF.md`](docs/ACCEPTED_BRIEF.md). Frozen IDs: [`data/frozen-ids.json`](data/frozen-ids.json).

## Stack choice

**Vite + React 19 + TypeScript + React Router + React Three Fiber (Three.js).**

Astro would be a reasonable static-content default. This slice still chooses a Vite SPA because:

- Human and Agent are two *readings* of one IA (client navigation, one catalog).
- The museum track is R3F. Shipping `@react-three/fiber` + `three` now, with a tiny landing canvas, keeps that door open without a parallel app.
- GitHub Pages wants a static `dist/`. Vite’s build plus a copied `404.html` is a known SPA fallback on project Pages.

The canvas is a slow wireframe icosahedron. If WebGL is missing or throws, a static SVG mark is shown instead.

## Local development

Requires Node 22+.

```bash
npm install
npm run validate   # 21 packs vs schema-ish contract + frozen ids
npm run dev        # http://localhost:5173
```

Other scripts:

| Script | What |
| --- | --- |
| `npm run build` | `tsc --noEmit` then Vite production build |
| `npm run preview` | Serve `dist/` locally |
| `npm run check` | validate + typecheck |

## GitHub Pages

Workflow: [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

On **push to `main`**: install, validate, build with `GITHUB_PAGES=true` (sets Vite `base` to `/grok-bot-test/`), upload the Pages artifact, deploy.

On **pull requests**: the same validate + build run; deploy is skipped.

Enable Pages in the GitHub repo: **Settings → Pages → Source: GitHub Actions**. After the first successful deploy the site is:

`https://bnivanov.github.io/grok-bot-test/`

SPA routes (`/human/...`) work because the build copies `index.html` to `dist/404.html`. GitHub Pages serves that fallback for unknown paths.

## Human vs Agent vs Museum

| Mode | Route | Contract |
| --- | --- | --- |
| Human | `/human`, `/human/:periodId`, `/human/wings/cn-portals` | Timeline of 10 frozen periods. Exhibits (later) labeled `remake` \| `distillation` \| `wayback`. |
| Agent | `/agent`, `/agent/:packId` | Language packs as JSON + prompt skeletons + rubrics. No second visual museum. |
| Shared | `/`, `/about` | Landing mode switch; product honesty. |
| Museum | landing canvas only | Placeholder 3D, not halls of rooms. |

**Zen Garden mechanic:** fixed content scaffold (these routes and IDs) × swappable language packs (`data/packs/*.json`). This slice does not yet restyle the chrome from a selected pack.

**Spine lock:** `period.jp_keitai_imode` is a period, not a wing. There is **no** East Asia portals spine period; `/human/wings/cn-portals` is the stub wing.

## Data contracts

- Periods: [`data/periods.json`](data/periods.json) (10).
- Packs: [`data/packs/`](data/packs/) — 17 `full` (placeholder tokens, valid JSON) and 4 `stub` (sparse + `stubNote`).
- Schema: [`data/schema/pack.schema.json`](data/schema/pack.schema.json).
- Types: [`src/types/atlas.ts`](src/types/atlas.ts).

The AI pack `lang.global.ai.ai_default_critique_teach.v1` sets `toggles.anti_slop: true` and critique dimensions `framework_sameness`, `glass_cliches`, `generative_slop`.

Regenerate pack JSON from the scaffold writer (optional): `node scripts/write-packs.mjs`. Pack files on disk are the source of truth for the app; `npm run validate` must pass.

## Site map

- `/` landing with Human \| Agent switch
- `/human` timeline
- `/human/period.early_vernacular` (and the other nine frozen ids)
- `/human/wings/cn-portals`
- `/agent` pack index
- `/agent/lang.global.standards.zen_garden.v1` (any frozen pack id)
- `/about`
