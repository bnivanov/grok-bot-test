# Steer: CloudAgent — Visual fidelity slice 1 (Opus 5)

**From:** Chief of Staff  
**To:** Cursor Cloud Agent  
**Agent id:** `bc-f77c013b-cb8c-4640-a485-e8fe3bf71f6d`  
**Model:** `claude-opus-5` · thinking=`true` · effort=`high` · fast=`false`  
**Repo:** https://github.com/bnivanov/grok-bot-test · starting_ref=`main`  
**Title:** Visual fidelity slice 1 (Opus 5)  
**When:** 2026-08-24 ~00:37 Rome  

---

You are doing the FIRST visual fidelity slice for the Design History Atlas on https://github.com/bnivanov/grok-bot-test (main now includes the merged scaffold from PR #1).

## Goal
Turn the functional Vite + React + R3F foundation into a museum-grade visual experience — without inventing historical schools or filling every pack with fake research. This slice is about look, motion, typography, spatial composition, and Human/Agent mode presence.

## Constraints (locked brief)
- Equal IA: education × agent tooling × museum
- Honesty line: v1 is globally *aimed* — labeled stubs, no invented schools
- Evidence types always labeled: remake | distillation | wayback
- Zen Garden mechanic: fixed scaffold × swappable language packs (start making this feel real on landing / human timeline)
- Do not break pack JSON contracts, frozen IDs, or routes
- Keep GitHub Pages base path working (`/grok-bot-test/`)
- Prefer performance: elegant Three.js/R3F, not a GPU meltdown
- Accessibility: don’t sacrifice contrast/focus for aesthetics; historical “inaccessible tells” if shown must be labeled and not the only path

## Visual direction (interpret with taste)
- Landing should feel like entering an atlas/museum, not a SaaS marketing page
- Human mode: chronological spine as a spatial or cinematic timeline; period cards with era-appropriate visual hints (tasteful, not costume cosplay of every era at once)
- Agent mode: denser, more instrumental, pack-as-tool aesthetic — still beautiful
- About page: clear, editorial
- Stub wings clearly marked as stubs
- Dark/light: pick a system that serves museum reading; document choice

## Out of scope for THIS slice
- Writing full historical essays for all periods
- Completing all 21 pack contents with real research tokens
- Partnerships/Wayback embeds at scale
- Perfect Flash remakes

## Done when
1. Landing + Human timeline + Agent index feel intentionally designed and coherent
2. R3F landing is more than a placeholder wireframe (still graceful WebGL fallback)
3. Typography, spacing, color, and motion are deliberate and documented briefly in PR
4. Build/validate still pass; Pages path intact
5. PR opened with before/after notes and screenshots if you can capture them

Start from main. Investigate the current UI, then raise visual quality surgically. Prefer a strong system over random ornament.
