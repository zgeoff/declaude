#!/usr/bin/env node
"use strict";

// Zero-dependency installer for the "declaude" Claude Code agent skill.
// Copies the bundled skill/ directory into .claude/skills/declaude.

const fs = require("fs");
const os = require("os");
const path = require("path");

const SKILL_NAME = "declaude";

function parseArgs(argv) {
  const args = { global: false, help: false };
  for (const arg of argv) {
    if (arg === "--global" || arg === "-g") {
      args.global = true;
    } else if (arg === "--help" || arg === "-h") {
      args.help = true;
    } else {
      console.error(`Unknown argument: ${arg}`);
      args.help = true;
    }
  }
  return args;
}

function printHelp() {
  console.log(`
declaude — install the "${SKILL_NAME}" Claude Code agent skill

Usage:
  npx declaude            Install into ./.claude/skills/${SKILL_NAME} (this project)
  npx declaude --global   Install into ~/.claude/skills/${SKILL_NAME} (all projects)
  npx declaude --help     Show this message
`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const source = path.join(__dirname, "..", "skill");
  if (!fs.existsSync(path.join(source, "SKILL.md"))) {
    console.error("Could not find the bundled skill (skill/SKILL.md). Installation aborted.");
    process.exitCode = 1;
    return;
  }

  const base = args.global ? os.homedir() : process.cwd();
  const dest = path.join(base, ".claude", "skills", SKILL_NAME);

  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(source, dest, { recursive: true });

  const where = args.global ? "~/.claude/skills" : "./.claude/skills";
  console.log(`✓ Installed the "${SKILL_NAME}" skill to ${where}/${SKILL_NAME}`);
  console.log(`  Ask Claude to "declaudeify <file>" to use it.`);
}

main();
