# AGENTS.md

Guidance for agents and contributors working on this repository.

## What this is

`declaude` is a single [Claude Code agent skill](https://code.claude.com/docs/en/skills), distributed as an npm package that installs itself via `npx`. The skill rewrites words and phrases commonly produced by LLMs into plainer, more common language.

## Layout

- `skill/SKILL.md` — the skill itself (frontmatter + instructions). This is the product.
- `bin/install.js` — zero-dependency installer; the `npx declaude` entrypoint. Copies `skill/` into `.claude/skills/declaude/`.
- `package.json` — npm metadata; the `files` array controls what gets published.
- `.github/workflows/publish.yml` — publishes to npm on a GitHub Release via OIDC trusted publishing.
- `README.md`, `LICENSE` — docs and the Unlicense.

## Adding or changing a banned phrase

Edit the **Banned phrases** table in `skill/SKILL.md` — that table is the entire detection list. Each row is one phrase plus its plainer alternatives. Keep the list strict and small; the skill is instructed to reword only what is listed. No code changes are needed.

## Conventions for the skill

- Follow [Anthropic's skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices): a concise, third-person `description` covering what it does and when to use it; keep `SKILL.md` well under 500 lines.
- Note: Anthropic's spec says the frontmatter `name` should avoid the reserved substrings `claude`/`anthropic`. This skill deliberately uses `declaude` for branding. If the skill ever fails to load, that is the first thing to check.

## Releasing

1. Bump `version` in `package.json`.
2. Commit and push.
3. Create a GitHub Release (tag, for example `v0.1.0`). The publish workflow runs and publishes to npm via OIDC — no token needed.

The **first** publish is done manually with an npm token, after which a Trusted Publisher is configured on npmjs.com for repo `zgeoff/declaude` + workflow `publish.yml`. Subsequent releases are tokenless.
