# Design History Atlas — Experiment Traceability Pack

**Repo:** `bnivanov/grok-bot-test`  
**Live site:** https://bnivanov.github.io/grok-bot-test/  
**Captured:** 2026-08-24 (Europe/Rome)

This folder is the **orchestration record** for the Design History Atlas experiment: product intent, locked decisions, inter-agent briefings (steer), turn timeline, and usage. It deliberately excludes cloud-agent **delivery** transcripts (the long execution logs that produced PRs). Those live in Cursor cloud-agent UI / local dumps if needed; what matters here is **what Chief of Staff asked others to do**.

## Contents

| Path | What it is |
|------|------------|
| [INTENT_AND_STEER.md](./INTENT_AND_STEER.md) | Product intent, operating model, how work was steered |
| [ORCHESTRATION_TIMELINE.md](./ORCHESTRATION_TIMELINE.md) | Chronological turns (user ↔ Chief of Staff ↔ agents) |
| [STEER_BRIEFS.md](./STEER_BRIEFS.md) | Full text of steering prompts (SendToAgent + CloudAgent launches) |
| [DECISIONS_AND_MODELS.md](./DECISIONS_AND_MODELS.md) | Locked brief decisions + model/effort policy |
| [USAGE_TRACE.md](./USAGE_TRACE.md) | Token usage vs Feature Analyst first chat + Pro+ limits |
| [research/](./research/) | Research memos used as brief inputs (MECE passes, frozen IDs) |
| [AGENT_GRAPH.md](./AGENT_GRAPH.md) | Who talked to whom |

## Agents involved

| Role | Id / handle | Job in this experiment |
|------|-------------|-------------------------|
| Chief of Staff | `3ab078c6-ded7-4fff-aeba-56c6e65dc269` | Orchestrator; user-facing; wrote all steer briefs |
| Design Atlas Researcher | `0839b48e-8de9-438f-a9f3-09e4f2c9dff5` | MECE / atlas research; no site build |
| Feature Analyst | `012e0a4c-8f8c-445e-a7a5-35a33e4ede9e` | Prior same-night chat (Hermes); usage baseline only |
| Cloud agent (cancelled) | `bc-77c93608-a7e1-4aff-8c2a-0f9d683fc083` | Scaffold attempt on default model — cancelled |
| Cloud agent (scaffold) | `bc-0a7315b8-7315-490e-9936-27fa67655072` | PR #1 foundation |
| Cloud agent (visual) | `bc-f77c013b-cb8c-4640-a485-e8fe3bf71f6d` | PR #2 visual fidelity |

## Explicitly out of scope for this pack

- Full cloud-agent conversation JSONL dumps (`cloud-agent-transcripts/bc-*.jsonl`)
- Browser/computerUse step logs except where they appear as outcomes in the timeline
- Invented historical schools or expanded pack research content
