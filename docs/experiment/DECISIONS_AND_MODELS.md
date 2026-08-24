# Locked decisions and model policy

## Product locks

| Decision | Choice |
|----------|--------|
| Primary audience | Balance education, agent tooling, museum equally |
| Evidence model | Mix remakes / distillations / Wayback; always labeled |
| Pack format | JSON + prompts only (no React/Three kits in v1) |
| AI-era floor | Critique + teach; unified anti-slop toggle (sameness + glass clichés + generative slop) |
| Geography | Global coverage aim in v1; stubs where under-sourced |
| Pack IDs | Freeze after global research pass — **frozen** |
| JP keitai / i-mode | Spine period #3 |
| East Asia portals period | Demoted; CN portals = stub wing; Cyworld = pack under Web 2.0 |
| BEM + WeChat | First-class packs under product systems (#9 / #10), not eras |
| Staffing | No Dev Grok bot; CoS + Researcher + cloud agents |
| Repo | `bnivanov/grok-bot-test` |

## Structural defaults (from research, accepted)

- Multi-axis atlas: period + pack first-class; tech/interaction/industry as tags
- Flash agency as own spine node
- Multi-pack nodes OK (brutal vs anti; glass vs AI)
- Zen Garden mechanic (fixed scaffold × swappable packs)

## Frozen spine (10)

1. `period.early_vernacular` (1994–2001)
2. `period.flash_agency` (1998–2008)
3. `period.jp_keitai_imode` (1999–2010)
4. `period.standards_zen` (2002–2009)
5. `period.web20_gloss` (2004–2011)
6. `period.skeuomorphic_mobile` (2007–2013)
7. `period.flat_metro` (2010–2015)
8. `period.responsive_bootstrap` (2010–2016)
9. `period.material_product_systems` (2014–2020)
10. `period.reaction_ai_default` (2014–)

See `research/design-atlas-v1-frozen-ids.json` for full pack ID list.

## Model policy (Bobby)

- **Confirm model + reasoning before every cloud-agent launch.**
- **Never use fast options** (`fast=false`).
- Default **structure / scaffold / docs:** `grok-4.6`, `effort=high`, `fast=false`.
- Default **visual fidelity:** `claude-opus-5`, `thinking=true`, `effort=high`, `fast=false`.

Note: Grok Bot *chat* usage rows in Cursor CSV appeared as `cursor-grok-4.5-high-fast` even when discussing 4.6 — billing label ≠ cloud-agent pin.
