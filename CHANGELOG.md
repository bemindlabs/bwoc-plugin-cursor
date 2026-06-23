# Changelog

All notable changes to the BWOC Cursor plugin are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-23

First release — the BWOC fleet adapter as a native **Cursor** plugin
(`.cursor-plugin/` format).

### Added

- **Cursor plugin manifest** (`.cursor-plugin/plugin.json` + `marketplace.json`) declaring
  rules, skills, commands, and agents.
- **`bwoc-fleet` rule** (`rules/bwoc-fleet.mdc`) — Cursor's idiomatic Agent-Requested
  context that teaches the agent to coordinate the fleet through the `bwoc` CLI.
- **8 slash commands** (`/bwoc-list`, `-status`, `-send`, `-run`, `-chat`, `-team`,
  `-task`, `-memory`) wrapping the `bwoc` CLI for fleet coordination, headless task runs,
  team / shared-task-list management, and workspace memory.
- **`bwoc-fleet` skill** — on-demand deep guidance for driving the fleet.
- **Local sub-agent generation** (`scripts/gen-agents.mjs`) — writes one native Cursor
  delegator per active fleet agent from your `.bwoc/agents.toml`; output is gitignored,
  so no private fleet detail is committed to this generic plugin.
- **CI** — `scripts/validate.mjs` structural smoke (manifest + marketplace parse, version
  parity, declared component paths exist, rule/command/skill frontmatter, no absolute /
  traversal paths).

[0.1.0]: https://github.com/bemindlabs/bwoc-plugin-cursor/releases/tag/v0.1.0
