#!/usr/bin/env node
// Structural smoke test for the BWOC Cursor plugin.
//
// Verifies the plugin is sound without installing it into Cursor: the manifest +
// marketplace parse and agree on version/name, every rule/command/skill carries the
// required frontmatter, and declared component paths exist. Exit 0 = structurally sound.
// The `bwoc` CLI itself is only advisory (not on PATH in CI).

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let fail = 0;
let warn = 0;
const ok = (m) => console.log(`  ok    ${m}`);
const bad = (m) => {
  console.log(`  FAIL  ${m}`);
  fail++;
};
const note = (m) => {
  console.log(`  warn  ${m}`);
  warn++;
};
const readJson = (rel) => JSON.parse(readFileSync(join(ROOT, rel), "utf8"));
const FM = /^---\n([\s\S]*?)\n---/;
const frontmatter = (path) => (readFileSync(path, "utf8").match(FM) || [])[1];

// --- 1. manifests ---------------------------------------------------------------
let plugin, market;
try {
  plugin = readJson(".cursor-plugin/plugin.json");
  if (!plugin.name) bad(".cursor-plugin/plugin.json: missing required `name`");
  else ok(".cursor-plugin/plugin.json parses (name + valid)");
} catch (e) {
  bad(`.cursor-plugin/plugin.json: ${e.message}`);
}
try {
  market = readJson(".cursor-plugin/marketplace.json");
  ok(".cursor-plugin/marketplace.json parses");
} catch (e) {
  bad(`.cursor-plugin/marketplace.json: ${e.message}`);
}
let pkg;
try {
  pkg = readJson("package.json");
  ok("package.json parses");
} catch (e) {
  bad(`package.json: ${e.message}`);
}
// version parity (plugin.json is source of truth)
const v = plugin?.version;
if (v && pkg?.version === v) ok(`version parity (${v})`);
else bad(`version drift: plugin=${v} package=${pkg?.version}`);

// --- 2. declared component paths exist ------------------------------------------
for (const key of ["rules", "skills", "commands", "agents"]) {
  if (!plugin?.[key]) continue;
  const p = join(ROOT, plugin[key]);
  if (existsSync(p)) ok(`component path ${key} → ${plugin[key]} exists`);
  else bad(`component path ${key} → ${plugin[key]} missing`);
}

// --- 3. rules (.mdc) ------------------------------------------------------------
const rulesDir = join(ROOT, "rules");
const rules = existsSync(rulesDir) ? readdirSync(rulesDir).filter((f) => f.endsWith(".mdc")) : [];
if (rules.length === 0) note("no rules found");
for (const f of rules) {
  const fm = frontmatter(join(rulesDir, f));
  if (!fm) bad(`rule ${f}: missing frontmatter`);
  else if (!/^description:\s*\S/m.test(fm)) bad(`rule ${f}: missing description:`);
  else ok(`rule ${f}`);
}

// --- 4. commands ----------------------------------------------------------------
const cmdDir = join(ROOT, "commands");
const cmds = existsSync(cmdDir)
  ? readdirSync(cmdDir).filter((f) => /\.(md|txt)$/.test(f) && f !== "README.md")
  : [];
if (cmds.length === 0) bad("no commands found");
for (const f of cmds) {
  const fm = frontmatter(join(cmdDir, f));
  if (!fm) bad(`command ${f}: missing frontmatter`);
  else if (!/^name:\s*\S/m.test(fm) || !/^description:\s*\S/m.test(fm))
    bad(`command ${f}: needs name: + description:`);
  else ok(`command ${f}`);
}

// --- 5. skills ------------------------------------------------------------------
const skillsDir = join(ROOT, "skills");
const skills = existsSync(skillsDir)
  ? readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory())
  : [];
if (skills.length === 0) note("no skills found");
for (const s of skills) {
  const sp = join(skillsDir, s, "SKILL.md");
  if (!existsSync(sp)) {
    bad(`skill ${s}: missing SKILL.md`);
    continue;
  }
  const fm = frontmatter(sp);
  if (!fm || !/^name:\s*\S/m.test(fm) || !/^description:\s*\S/m.test(fm))
    bad(`skill ${s}: SKILL.md needs name: + description:`);
  else ok(`skill ${s}`);
}

// --- 6. no absolute paths / parent traversal in manifest paths ------------------
for (const key of ["rules", "skills", "commands", "agents", "hooks", "logo"]) {
  const val = plugin?.[key];
  if (typeof val === "string" && (val.startsWith("/") || val.includes(".."))) {
    bad(`manifest ${key}: must be a relative in-plugin path (got ${val})`);
  }
}
ok("manifest paths are relative + traversal-free");

// --- 7. bwoc CLI (advisory) -----------------------------------------------------
try {
  const { execSync } = await import("node:child_process");
  execSync("command -v bwoc", { stdio: "ignore", shell: "/bin/bash" });
  ok("bwoc CLI on PATH");
} catch {
  note("bwoc CLI not on PATH — install it to actually drive the fleet (advisory)");
}

console.log("");
if (fail) {
  console.log(`FAIL — ${fail} problem(s)${warn ? `, ${warn} warning(s)` : ""}.`);
  process.exit(1);
}
console.log(
  `PASS — Cursor plugin is structurally sound${warn ? ` (${warn} advisory warning(s))` : ""}.`,
);
