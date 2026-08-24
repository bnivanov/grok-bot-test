# Design system — Design History Atlas

The visual system for the first fidelity slice. It exists so the atlas can look like an
institution rather than a template, without inventing history to fill the frame.

Everything below is enforced somewhere: tokens in `src/styles/tokens.css`, contrast in
`scripts/check-contrast.mjs` (part of `npm run validate`), era colour in `src/data/eras.ts`.

## The premise

An atlas is printed matter before it is a website: numbered plates, hairline rules, captions
that admit what a plate is, and a lot of unfilled paper. That reading drives three decisions
that show up everywhere:

1. **Hierarchy comes from rules and space, not shadows.** Elevation is used only where a
   period's own language used it (the Material specimen), never as site chrome.
2. **Every reconstruction is captioned.** The `remake | distillation | wayback` vocabulary is a
   visual component, not a footnote.
3. **Emptiness is allowed to show.** A stub is marked, not padded.

## Two rooms, not one theme and its inversion

| Room | Ground | Serves |
| --- | --- | --- |
| **Gallery** (dark) | `#0c0b0a`, warm near-black | The timeline. Era palettes read as lit objects against a low-lit wall, which is the whole point of comparing them side by side. |
| **Paper** (light) | `#f4efe6`, warm stock | Long reading and JSON. A dark field fatigues faster for prose and code, and the Agent view is mostly both. |

The site opens in the room the operating system asks for
(`prefers-color-scheme`), remembers the choice in `localStorage`, and applies it before first
paint via a small inline script in `index.html` so there is no flash of the wrong ground.

Both rooms resolve the *same* semantic tokens — `--ground`, `--surface`, `--ink`, `--ink-2`,
`--ink-3`, `--rule`, `--accent`, `--warn`, `--focus` — so no component knows which room it is
in. There is no `.dark-mode` variant of any component.

## Colour

Semantic only. Components never reference a raw hex.

- **Neutrals** are warm on both sides. A neutral-grey dark theme reads as a product dashboard;
  a warm one reads as a room.
- **House accent** is a burnt vermilion (`#e0653f` gallery, `#a83a1c` paper) — the red of a
  museum plate number and of printer's ink.
- **Evidence colours** are fixed and distinct per label so `remake`, `distillation`, and
  `wayback` are separable at a glance in both rooms.
- **Era colours are derived, never authored.** See below.

### Contrast

`npm run validate` fails the build if any of 16 token pairs per theme drops below its floor:
7:1 for body text, 4.5:1 for secondary text, captions, accents, warnings, and evidence labels,
3:1 for the focus ring. The script also asserts that `THEME_GROUND` in `src/theme/themes.ts`
still matches `--ground` in the CSS, since the era-colour maths depends on that pair agreeing.

## Era colour derivation

Period colour is not a designer's guess at "what 1998 looked like". For each period,
`src/data/eras.ts`:

1. Finds the period's **signature pack** — the first `full` pack mapped to it in
   `data/frozen-ids.json`.
2. Reads that pack's `tokens.palette`.
3. Picks the entry with the highest chroma that still clears 2:1 against *both* grounds. The
   floor matters: without it, Metro yellow and brutalist yellow win on chroma and then have to
   be darkened so far that the source hue is destroyed.
4. Nudges the winner toward white or black only as far as 4.5:1 requires, per room.

The result is that Early Vernacular is default-link blue, Flash is `#ff3300`, i-mode is its
orange, Web 2.0 is the social blue, Metro is Metro blue, and the reaction era is raw red —
all traceable to a frozen pack file rather than to taste.

If a period ever loses its signature pack or its palette, the house accent is used. No period
gets a colour that is not in the data.

## Type

Three families, each with one job.

| Role | Family | Notes |
| --- | --- | --- |
| Display | Fraunces (variable, `opsz` 20–144) | Plate numbers, page titles, section headings. Optical size is set per role, so a 14px wordmark and a 96px headline are not the same drawing. |
| Text | IBM Plex Sans | Body, ledes, descriptions. |
| Data | IBM Plex Mono | Ids, years, labels, counts, JSON, and all of the Agent view's furniture. |

The mono family is load-bearing rather than decorative: anything that is *an identifier in the
frozen scaffold* is set in mono. That is what makes `period.flash_agency` look like a key and
"Flash Agency" look like a name.

Scale is fluid (`--text-2xs` … `--text-5xl`), roughly 1.20 at 375px opening to 1.28 at 1440px.
Measures are capped: `--measure` 66ch for prose, `--measure-display` 17ch for display type.

## Space

A 4px base scale (`--space-1` … `--space-11`) plus one fluid `--gutter` that runs from 1.15rem
to 3rem. Section rhythm is deliberately large — `--space-9` between major sections — because
the ratio of white space to content is most of what separates a catalogue from a feed.

## Motion grammar

Documented as rules because the packs describe motion grammar too, and the site should be able
to state its own.

1. **Arrival only.** Content fades and rises `0.75rem` once, on first intersection. It never
   replays, and nothing in a reading column loops.
2. **One continuous motion in the product**, the landing canvas drift. Everything else is a
   response to input.
3. **Hover changes weight and tint, never layout.** No reflow on hover, anywhere.
4. **Stagger is capped** at 55ms per step and 6 steps, so the tenth plate never waits on a
   queue.
5. **Easing is arrival-shaped** — `cubic-bezier(0.16, 1, 0.3, 1)` — decelerating into place
   rather than bouncing.
6. **`prefers-reduced-motion` is a real branch, not an opacity trick.** All transitions collapse
   to ~0ms, reveals start visible, canvas drift and pointer parallax stop, and the canvas
   switches to `frameloop="demand"` so exactly one frame is rendered.

## The landing canvas

The canvas is not an abstract object. It draws the same ten periods the Human view lists: one
slab per period, length proportional to its span, placed on a shared 1994–2026 axis and
receding into depth, over a graticule with drop lines at each period's start and end year.
Overlapping eras overlap in space. Colours are the derived era accents.

Performance budget, deliberately small:

- ~12 draw calls: 10 slab meshes, 1 merged line geometry for the whole graticule, 1 point cloud
  of 520 dust particles.
- No shadows, no post-processing, no environment maps.
- `dpr` capped at 1.6, `powerPreference: 'low-power'`.
- `frameloop` is `'never'` when the canvas scrolls out of view or the tab is hidden, and
  `'demand'` under reduced motion.
- Three.js is a lazy chunk loaded only on `/`.

Fallbacks are graceful in two steps: a WebGL capability probe, then an error boundary. Either
one lands on `CanvasFallback`, which draws the *same spine* as a flat SVG strip chart rather
than a placeholder mark, so the landing still says what the atlas is.

## Mode presence

Human and Agent are two readings of one IA, so the chrome states which reading you are in
rather than restyling the whole site:

- `data-mode` on the site root drives a **status strip** under the masthead whose facts change
  per mode: period counts and the evidence vocabulary for Human, pack counts and the scaffold
  rule for Agent.
- **Agent** additionally gets a faint measured grid behind the page and a wider measure. Its
  index is a console: sticky table header, monospace ids, palette chips per pack, filters, a
  JSON view, and a per-row `apply` action.
- **Human** stays typographic: display serif, numbered plates, generous rules.

## Era specimens

Each plate carries a small framed specimen hinting at that period's visual language: browser
chrome and link blue for the vernacular web, a black stage and a preloader for Flash, dense
rows and a pictogram for i-mode, linen and letterpress for skeuomorphic mobile, and so on.

They are constrained on purpose:

- One markup shape (`.specimen` with four spans) styled ten ways in `src/styles/eras.css`. No
  images, no per-era components.
- Colours come only from the period's pack palette, injected as `--p0`…`--pN`.
- Each is `aria-hidden` and captioned with a `distillation` badge and the source pack id.
- They live inside a matte frame, ~120px tall. The rest of the page stays in the house
  language. This is the difference between a hint and a costume.

## Accessibility

- **Contrast is gated in CI**, see above.
- **One focus ring** — 2px `--focus` with a 3px offset — on every interactive element in both
  rooms, checked against ground and surface.
- **Historical "inaccessible tells" rule.** Period languages were often inaccessible and the
  atlas will eventually need to show that. When it does: the tell must be labelled, it must be
  decorative, and it must never be the only path to the information. The specimens follow the
  rule today — `aria-hidden`, and every fact they hint at is also present as text (palette hexes
  are exposed to screen readers via a visually hidden list).
- **Reduced motion** is honoured through to the WebGL frameloop.
- **Semantics kept**: the pack index is a real `<table>` with a caption and scoped headers, the
  timeline is an ordered list, the language panel is a labelled dialog that traps Escape and
  restores focus, and it is `inert` while closed.

## The Zen Garden mechanic, made partly real

The mechanic is *fixed scaffold × swappable language pack*. This slice implements a narrow but
honest version of it:

- **Language** in the masthead (and `apply` on any pack row or pack page) re-derives the site
  accent from that pack's own `tokens.palette`, contrast-guarded against the active room.
- Routes, ids, copy, and layout do not change. The scaffold is not forked.
- The active pack's period slab lifts and brightens in the 3D scene, tying the museum reading
  to the tooling reading.
- Selecting a **stub** pack changes nothing, because a stub has no tokens. The no-op is
  deliberate: the mechanic reports the state of the research instead of papering over it.

What it is not yet: a full re-skin of typography, spacing, and layout patterns from a pack.
That needs pack tokens richer than the current placeholders, and inventing those tokens is
exactly the thing the honesty line forbids.

## File map

| File | Holds |
| --- | --- |
| `src/styles/tokens.css` | Primitives and both theme palettes |
| `src/styles/base.css` | Reset, typography, focus, badges, buttons, reveal motion |
| `src/styles/chrome.css` | Masthead, mode presence, language panel, colophon |
| `src/styles/landing.css` | Frontispiece, contents, mechanic |
| `src/styles/human.css` | Spine chart, plates, stub marking, wings |
| `src/styles/agent.css` | Console, table, code blocks |
| `src/styles/pages.css` | Period, pack, wing, about |
| `src/styles/eras.css` | The ten era specimens |
| `src/data/eras.ts` | Era colour derivation and spine geometry |
| `src/theme/` | Room resolution and ground constants |
| `src/lang/` | Language pack selection and accent derivation |
| `scripts/check-contrast.mjs` | The contrast gate |
