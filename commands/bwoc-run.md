---
name: bwoc-run
description: Run a single task headless on a BWOC agent and capture the result
---

Run a single task non-interactively (headless mode) on a BWOC agent and capture its
result by wrapping the `bwoc` CLI.

Run (quote the task so the whole prompt is one argument):

```bash
bwoc run <agent> --task "<task prompt>"
```

`<agent>` is the target (id `agent-foo` or bare `foo`). Optional flags from
`bwoc run --help`: `--timeout <seconds>` to kill a long run, and `--json` for structured
`{ agent, backend, task, exit_code, duration_ms, output }`. Always quote user-supplied
values. Report the captured output verbatim.
