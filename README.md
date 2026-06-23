<div align="center">

# ▸ bwoc-plugin-cursor

**Coordinate a BWOC agent fleet from the [Cursor](https://cursor.com) editor.**

List and inspect agents, delegate or run headless tasks, manage Saṅgha teams and their
shared task list, and read workspace deep-memory — all by wrapping the `bwoc` CLI, in
Cursor's native plugin format (rules + skills + commands + sub-agents).

[![CI](https://github.com/bemindlabs/bwoc-plugin-cursor/actions/workflows/ci.yml/badge.svg)](https://github.com/bemindlabs/bwoc-plugin-cursor/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![format: Cursor plugin](https://img.shields.io/badge/format-cursor--plugin-black)](https://github.com/cursor/plugins)

</div>

## Install

Clone into your local Cursor plugins directory — Cursor picks it up immediately:

```bash
git clone https://github.com/bemindlabs/bwoc-plugin-cursor \
  ~/.cursor/plugins/local/bwoc
```

The `bwoc-fleet` rule, the `/bwoc-*` commands, and the `bwoc-fleet` skill become available
in any workspace that hosts a BWOC fleet (a `.bwoc/agents.toml`, or `BWOC_WORKSPACE` set).

> For a **Claude Code** build see [`bwoc-plugin-claude`](https://github.com/bemindlabs/bwoc-plugin-claude);
> for a **universal** one-install-everywhere build (Codex / Copilot / Grok / Cursor / Claude)
> see [`bwoc-plugin-vercel`](https://github.com/bemindlabs/bwoc-plugin-vercel). This repo is
> the **Cursor-native** adapter, in the official [`cursor/plugins`](https://github.com/cursor/plugins) format.

## What it provides

| Component | Description |
| --- | --- |
| **`bwoc-fleet` rule** | Agent-Requested context teaching Cursor to drive the fleet via the `bwoc` CLI |
| **8 slash commands** | `/bwoc-list` · `-status` · `-send` · `-run` · `-chat` · `-team` · `-task` · `-memory` |
| **`bwoc-fleet` skill** | On-demand deep guidance for fleet coordination |
| **Local sub-agents** | Generate native `@agent-<id>` delegates from *your* fleet (gitignored) |

## Usage

```text
/bwoc-list                          # who's in the fleet
/bwoc-status --all                  # health + identity of every agent
/bwoc-run researcher "summarize the latest deploy logs"
/bwoc-send ops "rotate the staging token when you get a sec"
/bwoc-team list                     # Saṅgha teams + shared task lists
/bwoc-memory search "release"       # recall stored workspace context
```

Every command is a thin wrapper over the `bwoc` CLI — no server or daemon. Read-only verbs
(`list`, `status`, `*-list`, `memory show/search`) are safe to run anytime; treat `send`,
`run`, `task`/`team` mutations, and `memory put/rm` as mutating.

### Native sub-agents (optional)

```bash
BWOC_WORKSPACE=/path/to/your/workspace npm run gen-agents
```

Writes one delegator per active agent into `agents/` (gitignored). Cursor then exposes
your fleet as first-class `@agent-<id>` delegates.

## Develop

```bash
npm run validate   # structural smoke test
npm test           # alias for validate
```

The manifest is **`.cursor-plugin/plugin.json`** (source of truth). The rule lives in
`rules/`, commands in `commands/`, the skill in `skills/bwoc-fleet/`.

## Requirements

- The [`bwoc`](https://github.com/bemindlabs) CLI on your `PATH`
- Cursor 2.5+ (plugin support)
- Node.js 18+ (for the validate / gen scripts)

## License

[MIT](./LICENSE) © 2026 Bemind Technology
