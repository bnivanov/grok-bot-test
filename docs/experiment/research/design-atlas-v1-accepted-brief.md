# Design History Atlas — Accepted Brief (v1 engineering handoff)

**Status:** ACCEPTED 24 Aug 2026 · Pack IDs frozen · Ready for site build  
**Product balance:** education × agent tooling × museum (equal IA surface)  
**Pack format:** JSON + prompts only (`pack.json` + `prompts/*.md`)  
**Evidence:** remake | distillation | Wayback — always labeled  
**UX mechanic:** Zen Garden pattern (fixed content scaffold × swappable language packs)

---

## Frozen v1 spine (10 periods)

| # | Period ID | Years | Notes |
|---|-----------|-------|-------|
| 1 | `period.early_vernacular` | 1994–2001 | Tables, GIF, dial-up |
| 2 | `period.flash_agency` | 1998–2008 | Plugin canvas; FWA/agency culture; EOL 2020 coda |
| 3 | `period.jp_keitai_imode` | 1999–2010 | **Spine** — cHTML, carriers, emoji; not folded into Western mobile |
| 4 | `period.standards_zen` | 2002–2009 | WaSP, Zen Garden 2003, CSS separation |
| 5 | `period.web20_gloss` | 2004–2011 | Gradients, badges, AJAX social chrome; KR Cyworld pack hangs here |
| 6 | `period.skeuomorphic_mobile` | 2007–2013 | iOS-era realism / touch metaphor |
| 7 | `period.flat_metro` | 2010–2015 | WP7/Metro → iOS 7 |
| 8 | `period.responsive_bootstrap` | 2010–2016 | Marcotte RWD; Bootstrap sameness |
| 9 | `period.material_product_systems` | 2014–2020 | Material + systems practice; **BEM + WeChat packs hang here** |
| 10 | `period.reaction_ai_default` | 2014– | Multi-pack: brutal \| anti \| glass \| AI-default |

**Removed vs prior draft:** East Asia high-density portals as a spine period.  
**Museum wings (not spine):** CN portals (labeled stub); optional BR/ZA early commercial stubs; EU Flash exemplars under period 2.

**Axes:** `period` + `pack` first-class. Tech / interaction / industry = filter tags only.

---

## Frozen v1 pack IDs (canonical)

Pattern: `lang.<region|global>.<period_slug>.<pack_slug>.v1`

### Core
1. `lang.global.vernacular.early_tables.v1`
2. `lang.global.flash.agency_portfolio.v1`
3. `lang.global.standards.zen_garden.v1`
4. `lang.global.web20.gloss.v1`
5. `lang.global.skeuo.ios_era.v1`
6. `lang.global.flat.metro.v1`
7. `lang.global.responsive.bootstrap.v1`
8. `lang.global.systems.material.v1`
9. `lang.global.reaction.brutal_raw.v1`
10. `lang.global.reaction.anti_design.v1`
11. `lang.global.glass.glassmorphism.v1`
12. `lang.global.ai.ai_default_critique_teach.v1`

### Regional / methodology (first-class)
13. `lang.jp.mobile_keitai.imode_chtml.v1` — primary period #3  
14. `lang.jp.density.ma_spectrum.v1` — spectrum pack (not a named school)  
15. `lang.kr.social.cyworld_minihompy.v1` — under Web 2.0 social skins (period #5)  
16. `lang.ru.systems.bem.v1` — under product systems (period #9)  
17. `lang.cn.systems.wechat_miniprogram_weui.v1` — under product systems (period #9)

### Stub / thin (ship labeled stub, expand later)
18. `lang.cn.portal.high_density.v1` — **stub wing** (not spine)  
19. `lang.jp.flash.flash_lite_mobile.v1` — stub sibling under Flash  
20. `lang.br.flash.agency_commercial.v1` — stub-ready  
21. `lang.za.vernacular.early_commercial.v1` — stub  

**Optional later (not frozen required):** neubrutal sibling; a11y cross-tag thin pack.

---

## Pack JSON contract (minimum)

```json
{
  "id": "lang.global.ai.ai_default_critique_teach.v1",
  "primaryPeriod": "period.reaction_ai_default",
  "status": "full|stub",
  "region": "global|jp|cn|kr|ru|br|za",
  "tokens": {},
  "layoutPatterns": [],
  "motionGrammar": [],
  "copyTone": {},
  "antiPatterns": [],
  "generationConstraints": [],
  "promptSkeletons": {},
  "evidence": [{ "type": "remake|distillation|wayback", "ref": "", "label": "" }],
  "teachRubric": {},
  "critiqueRubric": {},
  "toggles": { "anti_slop": true }
}
```

**AI pack:** one unified anti-slop rubric covering (1) framework sameness (2) glass clichés (3) generative pill/gradient/3-card slop. Toggle `anti_slop` in pack JSON.

**Multi-pack periods:** #10 reaction floor = brutal + anti + glass + AI. Related-not-merged: Flash ↔ JP Flash Lite; Material/systems ↔ BEM ↔ WeChat.

---

## Site map (unchanged intent)

- `/` landing + human|agent mode  
- `/human` timeline + `/human/[period]`  
- `/agent` packs + `/agent/[packId]`  
- `/about`  
- Wings: `/human/wings/cn-portals` (stub), etc.

Stack: Three.js, GitHub Pages. Do not embed binary corpora; link labeled evidence.

---

## Honesty line (product copy)

> v1 is globally *aimed*: regional packs where evidence is strong; stubs where research is open; no invented schools.

---

## Out of scope for v1 freeze

Invented continental schools; neumorphism as spine; Y2K/bento/Liquid Glass as floors; parallel JP/CN period trees; QQ UI “school”; freezing additional IDs without research pass.
