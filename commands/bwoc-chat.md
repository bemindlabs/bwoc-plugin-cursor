---
name: bwoc-chat
description: Open an interactive chat session with a BWOC agent
---

Start an interactive chat with a BWOC agent — execs the agent's backend CLI with its
manifest-driven model — by wrapping the `bwoc` CLI.

Run:

```bash
bwoc chat <agent>
```

`<agent>` is the target (id `agent-foo` or bare `foo`). Optional flags from
`bwoc chat --help`: `--tmux` (run under tmux), `--ghostty` (new Ghostty window,
macOS-only), `--tui` (full-screen ratatui client; harness backends only), `--team <team>`
(join a team's shared chat channel; requires `--tui`).

Note: `bwoc chat` execs an interactive backend CLI and takes over the terminal. For a
one-shot task inside Cursor prefer `/bwoc-run`; surface `bwoc chat` to the user for a
hands-on session.
