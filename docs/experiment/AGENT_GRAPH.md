# Agent graph (steer edges only)

```
Bobby (user)
   │
   ▼
Chief of Staff ──────────────────────────────┐
   │                                         │
   │ SendToAgent (research briefs)           │ CloudAgent launch/reply (build briefs)
   ▼                                         ▼
Design Atlas Researcher              Cursor Cloud Agents
   │                                  ├─ scaffold (Grok 4.6 high) → PR #1
   │ research memos                   ├─ cancelled scaffold (default/high-fast)
   └──────────► Chief of Staff        └─ visual (Opus 5 thinking high) → PR #2
                      │
                      ▼
                   Bobby (decisions via widgets)
```

No dedicated Dev Grok bot. Feature Analyst was a same-night baseline chat, not on the atlas build path.
