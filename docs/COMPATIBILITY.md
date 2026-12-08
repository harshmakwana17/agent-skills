# Compatibility

Skills are authored as portable Markdown instructions with YAML frontmatter, following the [Agent Skills specification](https://agentskills.io/specification). Format support does not guarantee identical activation, tools, permissions, or behavior.

## Installation targets

The following locations are relative to the target project or user home. Place the complete `<skill-name>/` directory inside the chosen skill directory.

| Tool | Project directory | User-wide directory | Documentation |
| --- | --- | --- | --- |
| Google Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` | [Official docs](https://antigravity.google/docs/skills) |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` | [Official docs](https://code.claude.com/docs/en/skills) |
| Cursor | `.cursor/skills/` | `~/.cursor/skills/` | [Official docs](https://cursor.com/docs/skills) |
| OpenAI Codex | `.agents/skills/` | `~/.agents/skills/` | [Official docs](https://developers.openai.com/codex/skills) |
| Other agents | Consult the installed tool's documentation | Consult the installed tool's documentation | [Agent Skills specification](https://agentskills.io/specification) |

Some versions support additional or legacy locations. Confirm discovery paths and configuration conventions against the installed version before relying on them. The source repository remains `skills/<skill-name>/SKILL.md` regardless of installation target.

## Portability rules

- Prefer the active tool's native capabilities and documented formats.
- Do not assume Claude Code or any particular vendor is installed.
- Preserve Vibe Coding's documentation baseline; adapt tool-specific configuration using supported equivalents and document inactive or unsupported templates.
- Do not assume access to shell, browser, Git, subagents, MCP servers, or external services. Report unavailable capabilities.
- Keep one canonical source; avoid redundant vendor-specific copies in the library.

## Verification status

Platform documentation describes skill-format support. The Vibe Coding skill has not been runtime-certified across these tools in this repository. Before relying on a skill, verify activation, approval gates, file access, and representative tasks in your environment. Record tool version, scenarios, results, and limitations. Do not represent documentation support as a passed runtime test.
