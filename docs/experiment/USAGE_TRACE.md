# Usage trace (experiment vs baseline vs limits)

Source: Cursor dashboard CSV `/home/box/Downloads/usage-events-2026-08-24.csv` (exported 2026-08-24) + Spending UI. Times in **Europe/Rome (UTC+2)** unless noted. Usage UI “9pm” = 21:00 UTC = **23:00 Rome**.

## Cloud agents (this experiment)

| Run | Agent id | Model (CSV) | Tokens | Notes |
|-----|----------|-------------|--------|-------|
| Cancelled scaffold | `bc-77c93608-…` | `cursor-grok-4.6-high-fast` | 19,162 | Cancelled; replaced |
| Scaffold PR #1 | `bc-0a7315b8-…` | `cursor-grok-4.6-high` | 4,530,978 | Merged |
| Visual PR #2 | `bc-f77c013b-…` | `claude-opus-5-thinking-high` | 44,278,058 | Merged |
| **Cloud subtotal** | | | **~48,828,198** | All Included; $0 on-demand |

## Grok Bot chats (no Cloud Agent ID)

| Chat | Window (Rome) | Tokens | Model (CSV) |
|------|---------------|--------|-------------|
| Feature Analyst (first chat) | 23:01–23:38 Aug 23 | **~10,035,505** | `cursor-grok-4.5-high-fast` |
| Chief of Staff from 23:38 cut | 23:38 Aug 23 → morning Aug 24 | **~11,106,205** | same |
| Design Atlas Researcher (nested) | 23:55–00:09 | **~3,945,186** | same |
| CoS-only approx (excl researcher window) | | **~7.2M** | |

**Ratio:** CoS from 23:38 ≈ **1.11×** FA first-chat tokens.

## Vs Pro+ limits (Spending UI at capture)

| Pool | UI | Relevance |
|------|-----|-----------|
| Cursor Models (Grok/Composer) | **1% used** · reset Sep 23 | Grok Bot chats + Grok cloud |
| Other Models | **27% used** · reset Sep 23 | Opus visual (~44M) dominated week’s third-party tokens |
| Grok Bot weekly | **7% used** · reset Aug 30 | FA + CoS + Researcher |
| On-demand | **Disabled** | Hard stop at pool limit |

Absolute pool denominators are **not** shown in UI. Docs: Pro+ includes ~$70 API / Other Models allowance + separate Cursor Models pool. Rough read: Opus slice alone is on the order of ~20% of monthly Other Models (estimate from 27% pool × share of week’s Other tokens) — not a precise meter.
