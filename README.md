# Design History Atlas

A visually ambitious site on the history of web and digital design. This repository is the **first engineering slice**: project foundation, frozen information architecture, empty-but-valid data contracts, and a GitHub Pages deploy path.

It is **not** a finished Three.js museum and it does **not** invent historical schools to fill gaps.

**Honesty line:** v1 is globally *aimed* — strong packs + labeled stubs.

Canonical product brief: [`docs/ACCEPTED_BRIEF.md`](docs/ACCEPTED_BRIEF.md). Frozen IDs: [`data/frozen-ids.json`](data/frozen-ids.json). Visual system: [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md). Experiment orchestration trace: [`docs/experiment/`](docs/experiment/).

## Stack choice

**Vite + React 19 + TypeScript + React Router + React Three Fiber (Three.js).**

Astro would be a reasonable static-content default. This slice still chooses a Vite SPA because:

- Human and Agent are two *readings* of one IA (client navigation, one catalog).
- The museum track is R3F. Shipping `@react-three/fiber` + `three` now, with a tiny landing canvas, keeps that door open without a parallel app.
- GitHub Pages wants a static `dist/`. Vite’s build plus a copied `404.html` is a known SPA fallback on project Pages.

The landing canvas draws the ten-period spine in space — one slab per period, length proportional to its span, on a shared 1994–2026 axis. If WebGL is missing or throws, the same spine is drawn as a flat SVG strip chart.

## Visual system

Two rooms rather than one theme and its inversion: **Gallery** (warm dark, for comparing era palettes) and **Paper** (warm light, for prose and JSON). The site opens in whichever the OS asks for, remembers the choice, and applies it before first paint.

Era colours are **derived, not authored** — each period takes its accent from its signature pack's `tokens.palette`, contrast-guarded per room. Nothing on the timeline is a guess at what a decade looked like.

Full rationale, motion grammar, performance budget, and the accessibility rules: [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Local development

Requires Node 22+.

```bash
npm install
npm run validate   # 21 packs vs contract + frozen ids, then theme contrast
npm run dev        # http://localhost:5173
```

Other scripts:

| Script | What |
| --- | --- |
| `npm run build` | `tsc --noEmit` then Vite production build |
| `npm run preview` | Serve `dist/` locally |
| `npm run check` | validate + typecheck |

`npm run validate` runs two gates. [`scripts/validate-packs.mjs`](scripts/validate-packs.mjs) checks the 21 packs against the frozen ids and the pack contract. [`scripts/check-contrast.mjs`](scripts/check-contrast.mjs) fails the build if any theme token pair drops below its WCAG floor, so the accessibility claim is enforced rather than asserted.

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
| Human | `/human`, `/human/:periodId`, `/human/wings/cn-portals` | Spine chart of 10 frozen periods plus numbered plates. Exhibits (later) labeled `remake` \| `distillation` \| `wayback`. |
| Agent | `/agent`, `/agent/:packId` | Pack console: filters, palette chips, JSON view, prompt skeletons, rubrics. No second visual museum. |
| Shared | `/`, `/about` | Frontispiece and mode switch; product honesty. |
| Museum | landing canvas only | The spine in 3D, not halls of rooms. |

The chrome states which reading you are in: a status strip under the masthead changes its facts per mode, and the Agent view is denser and mono-forward with a measured grid behind it.

**Zen Garden mechanic:** fixed content scaffold (these routes and IDs) × swappable language packs (`data/packs/*.json`). **Language** in the masthead — or `apply` on any pack — re-derives the site accent from that pack's `tokens.palette`, contrast-guarded, without touching a route, id, or line of copy. Applying a stub pack is a no-op, because a stub has no tokens; that is the honest outcome rather than a hidden fallback. Full re-skinning of type and layout from a pack is still later work.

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
