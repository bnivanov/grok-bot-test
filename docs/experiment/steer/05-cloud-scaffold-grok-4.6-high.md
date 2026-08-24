# Steer: CloudAgent — Scaffold Design History Atlas (Grok 4.6 high)

**From:** Chief of Staff  
**To:** Cursor Cloud Agent  
**Agent id:** `bc-0a7315b8-7315-490e-9936-27fa67655072`  
**Model:** `grok-4.6` · effort=`high` · fast=`false`  
**Repo:** https://github.com/bnivanov/grok-bot-test  
**Title:** Scaffold Design History Atlas (Grok 4.6 high)  
**When:** 2026-08-24 ~00:11 Rome (relaunched after cancelling default-model run)

---

Scaffold the Design History Atlas site in this repo (bnivanov/grok-bot-test). This is the FIRST engineering slice only: project foundation + IA + empty data contracts + GitHub Pages path. Do NOT fill all historical content or build a finished Three.js museum yet.

NOTE: A prior scaffold attempt on this repo may have been cancelled mid-flight. Inspect the repo state first; if a partial branch/PR exists, continue cleanly or reset to a coherent scaffold on a fresh branch — do not leave a half-broken tree.

## Product (accepted brief)
A visually ambitious site on the history of web and digital design.
- Equal IA for: education, agent tooling, museum
- Human view: timeline of periods + exhibits (evidence labeled remake | distillation | wayback)
- Agent view: language packs as JSON + prompts only
- Zen Garden mechanic: fixed content scaffold × swappable language packs
- Honesty line in copy: v1 is globally *aimed* — strong packs + labeled stubs; no invented schools
- Stack preference: modern static site suitable for GitHub Pages (Vite + React or Astro are fine — pick one and justify in README). Include Three.js (or R3F) as a dependency and a minimal placeholder 3D landing canvas (simple, performant — not a full museum yet).
- Target GitHub Pages deploy via GitHub Actions.

## Site map to implement (routes + stub pages)
- `/` landing with human | agent mode switch
- `/human` timeline of periods
- `/human/[periodId]` period page (placeholder content)
- `/human/wings/cn-portals` stub wing example
- `/agent` pack index
- `/agent/[packId]` pack page rendering JSON fields + linked prompts
- `/about` product honesty + how to read modes

## Frozen v1 spine (10 periods) — commit as data
1. period.early_vernacular (1994–2001)
2. period.flash_agency (1998–2008)
3. period.jp_keitai_imode (1999–2010) — spine, not a wing
4. period.standards_zen (2002–2009)
5. period.web20_gloss (2004–2011)
6. period.skeuomorphic_mobile (2007–2013)
7. period.flat_metro (2010–2015)
8. period.responsive_bootstrap (2010–2016)
9. period.material_product_systems (2014–2020)
10. period.reaction_ai_default (2014–)

No East Asia portals spine period. CN portals = stub wing only.

## Frozen pack IDs — create one folder (or file) per pack with status full|stub
FULL: lang.global.vernacular.early_tables.v1, lang.global.flash.agency_portfolio.v1, lang.global.standards.zen_garden.v1, lang.global.web20.gloss.v1, lang.global.skeuo.ios_era.v1, lang.global.flat.metro.v1, lang.global.responsive.bootstrap.v1, lang.global.systems.material.v1, lang.global.reaction.brutal_raw.v1, lang.global.reaction.anti_design.v1, lang.global.glass.glassmorphism.v1, lang.global.ai.ai_default_critique_teach.v1, lang.jp.mobile_keitai.imode_chtml.v1 → period.jp_keitai_imode, lang.jp.density.ma_spectrum.v1 → period.jp_keitai_imode, lang.kr.social.cyworld_minihompy.v1 → period.web20_gloss, lang.ru.systems.bem.v1 → period.material_product_systems, lang.cn.systems.wechat_miniprogram_weui.v1 → period.material_product_systems

STUB: lang.cn.portal.high_density.v1 (wing, primaryPeriod null), lang.jp.flash.flash_lite_mobile.v1 → period.flash_agency, lang.br.flash.agency_commercial.v1 → period.flash_agency, lang.za.vernacular.early_commercial.v1 → period.early_vernacular

## Pack JSON contract (minimum fields for each pack)
id, primaryPeriod, status (full|stub), region, tokens, layoutPatterns, motionGrammar, copyTone, antiPatterns, generationConstraints, promptSkeletons, evidence[{type,ref,label}], teachRubric, critiqueRubric, toggles (AI pack must include anti_slop: true). Stub packs can have sparse but valid JSON + a short stub note. Full packs can use placeholder content but must validate against the schema. Include TypeScript types or JSON schema.

AI pack unified anti-slop rubric dimensions: framework_sameness, glass_cliches, generative_slop.

## Also commit into the repo
- `docs/ACCEPTED_BRIEF.md` summarizing the brief
- `data/frozen-ids.json` with periods, packs.full, packs.stub, packPrimaryPeriod map, structureLocks
- README: how to run locally, how Pages deploys, how Human vs Agent modes work
- Replace/repurpose any existing README from the empty test repo

## Done when
1. App builds and has the routes above with navigation that works
2. All 21 pack stubs/files exist with valid JSON
3. GitHub Actions workflow for Pages is present and documented
4. Minimal Three.js/R3F placeholder on landing (graceful if WebGL fails)
5. PR opened with clear summary of architecture choices

Investigate the repo first (it may only have a README). Prefer clean architecture over premature content. You are free to choose Vite+React+R3F vs Astro if it better fits GitHub Pages — document the choice.
