---
name: bwoc-send
description: Append a message to a BWOC agent's inbox
---

Append a message to a BWOC agent's inbox (`.bwoc/inbox.jsonl`) by wrapping the `bwoc` CLI.

Run (quote the message so multi-word text stays one argument):

```bash
bwoc send <agent> "<message>"
```

`<agent>` is the recipient (id `agent-foo` or bare `foo`). Optional flags from
`bwoc send --help`: `--from <agent>` (agent → agent sender), `--reply-to <messageId>`,
`--no-wakeup`, or `--file <FILE>` instead of an inline message. Always quote user-supplied
values. Report the confirmation output verbatim.
