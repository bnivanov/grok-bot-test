# Accepted brief — Design History Atlas (v1 scaffold)

This document freezes the product brief for the first engineering slice: project foundation, information architecture, empty data contracts, and a GitHub Pages path. It is not a finished museum and it does not fill historical content.

## Product

A visually ambitious site on the history of web and digital design, with **equal IA** for:

1. **Education** — human-readable periods, exhibits, and teaching copy.
2. **Agent tooling** — language packs as JSON plus prompt skeletons only.
3. **Museum** — a future 3D spatial reading; this slice ships a performant placeholder canvas, not a hall of exhibits.

### Honesty line

v1 is globally *aimed*: strong packs and labeled stubs. No invented schools. Regional depth that is not yet researched stays a stub (or a stub wing), never a synthesized canon.

### Zen Garden mechanic

Fixed **content scaffold** × swappable **language packs**. The document/IA does not fork per skin. Packs describe tokens, layout patterns, motion grammar, constraints, and rubrics; they do not replace routes.

### Evidence labels

Human-facing exhibits and pack evidence must be labeled one of:

- `remake`
- `distillation`
- `wayback`

### Modes

| Mode | What it is | What it is not |
| --- | --- | --- |
| Human | Timeline of periods + exhibits | A dump of JSON |
| Agent | Pack index, JSON fields, linked prompts | A second visual museum |
| Museum | Placeholder 3D landing canvas in this slice | A finished Three.js institution |

## Frozen v1 spine (10 periods)

1. `period.early_vernacular` (1994–2001)
2. `period.flash_agency` (1998–2008)
3. `period.jp_keitai_imode` (1999–2010) — **spine, not a wing**
4. `period.standards_zen` (2002–2009)
5. `period.web20_gloss` (2004–2011)
6. `period.skeuomorphic_mobile` (2007–2013)
7. `period.flat_metro` (2010–2015)
8. `period.responsive_bootstrap` (2010–2016)
9. `period.material_product_systems` (2014–2020)
10. `period.reaction_ai_default` (2014–)

There is **no East Asia portals spine period**. Chinese portals exist only as stub wing `wing.cn-portals` (`/human/wings/cn-portals`).

Canonical IDs, pack lists, and `packPrimaryPeriod` live in `data/frozen-ids.json`.

## Frozen packs (21)

**Full (17):** see `data/frozen-ids.json` → `packs.full`. Full packs in this slice use **placeholder** tokens and copy that still validate against `data/schema/pack.schema.json`.

**Stub (4):** sparse valid JSON plus `stubNote`.

- `lang.cn.portal.high_density.v1` — wing; `primaryPeriod` is `null`
- `lang.jp.flash.flash_lite_mobile.v1` → `period.flash_agency`
- `lang.br.flash.agency_commercial.v1` → `period.flash_agency`
- `lang.za.vernacular.early_commercial.v1` → `period.early_vernacular`

The AI pack `lang.global.ai.ai_default_critique_teach.v1` must set `toggles.anti_slop: true` and expose critique dimensions `framework_sameness`, `glass_cliches`, `generative_slop`.

## Site map (this slice)

- `/` — landing with Human | Agent mode switch and placeholder 3D canvas
- `/human` — timeline of periods
- `/human/:periodId` — period page (placeholder content)
- `/human/wings/cn-portals` — stub wing example
- `/agent` — pack index
- `/agent/:packId` — pack page (JSON fields + linked prompts)
- `/about` — product honesty + how to read modes

## Pack JSON contract (minimum)

`id`, `primaryPeriod`, `status` (`full` | `stub`), `region`, `tokens`, `layoutPatterns`, `motionGrammar`, `copyTone`, `antiPatterns`, `generationConstraints`, `promptSkeletons`, `evidence[]` (`type`, `ref`, `label`), `teachRubric`, `critiqueRubric`, `toggles`.

Types: `src/types/atlas.ts`. Schema: `data/schema/pack.schema.json`.

## Stack (accepted for this repo)

**Vite + React + TypeScript + React Router + React Three Fiber.**

Chosen over Astro because Human/Agent is a client mode over one IA, the museum path is R3F, and GitHub Pages wants a single static `dist/`. See README for deploy details.

## Out of scope for this slice

- Filling historical essays, image research, or wayback captures
- A navigable 3D museum of rooms
- Runtime visual skinning of the whole site from a pack (the mechanic is specified; the swapper is later)
- Inventing schools to occupy stub packs
