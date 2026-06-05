# declaude

Reword words and phrases commonly used by LLMs into plainer, more common language — packaged as an installable [Claude Code](https://code.claude.com) agent skill.

> ⚠️ Don't use if you're a civil engineer.

## Install

```sh
npx declaude            # install into ./.claude/skills/declaude (this project)
npx declaude --global   # install into ~/.claude/skills/declaude (all projects)
```

## Use

Ask Claude to **declaudeify** a file:

> declaudeify README.md

You can name one file or several. If you don't name any, Claude asks which file to fix. Only phrases on the skill's strict list are reworded — nothing else is touched.

## License

[The Unlicense](LICENSE) — public domain. Do whatever you want.
