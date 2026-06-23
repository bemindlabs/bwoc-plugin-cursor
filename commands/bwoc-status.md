---
name: bwoc-status
description: Show a BWOC agent's health + identity snapshot (read-only)
---

Show the per-agent health + identity snapshot from the BWOC workspace by wrapping the `bwoc` CLI.

Run:

```bash
bwoc status
```

Pass an optional agent name (id `agent-foo` or bare `foo`) for one agent, or `--all` for
the full detail block of every agent. Omit it for the per-agent table summary. Other flags
from `bwoc status --help`: `--banner`, `--json`. Report the output verbatim.
