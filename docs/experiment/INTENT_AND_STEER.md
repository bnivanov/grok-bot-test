# Intent and steer

## Product intent (Bobby’s brief)

Build a website on the **history of web and digital design** — major movements from the field’s emergence through today — hosted on **GitHub Pages**, visually ambitious (**Three.js** / R3F), with two modes:

1. **Human view** — history, eras, notable examples (museum + education).
2. **Agent view** — structured information agents need to create in those design languages (tooling).

v1 balances **education × agent tooling × museum** equally. Evidence may mix remakes, distillations, and Wayback embeds, always labeled. Agent packs ship as **JSON + prompts only**. Geography aims global in v1 with labeled stubs (no invented schools). AI-era floor both critiques and teaches, with one unified anti-slop toggle.

## Operating model (how we ran it)

| Seat | Tool | Responsibility |
|------|------|----------------|
| Orchestrator | Chief of Staff (Grok Bot) | Plan, lock decisions with Bobby, brief researchers and cloud agents, merge/Pages ops, usage capture |
| Research | Design Atlas Researcher | MECE validation, global spine, frozen pack IDs; **does not build the site** |
| Build | Cursor cloud agents | Repo edits + PRs only |
| Visual fidelity | Claude Opus 5 (thinking, high, fast=false) | Design system / museum UI slice |
| Structure / docs / scaffold | Grok 4.6 (high, fast=false) | Foundation scaffold + this trace pack |

**No dedicated Dev Grok bot** — cloud agents build; Chief of Staff orchestrates.

## Steer vs delivery

- **Steer (this pack):** prompts Chief of Staff sent via `SendToAgent` and `CloudAgent` launch/reply; decision locks; research inputs.
- **Delivery (excluded):** multi-hour cloud-agent tool transcripts that implemented PRs #1/#2.

## Outcomes

- Research pass accepted; pack IDs frozen to v1.
- PR #1 scaffold merged; PR #2 visual fidelity merged.
- GitHub Pages live: https://bnivanov.github.io/grok-bot-test/
