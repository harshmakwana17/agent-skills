# Sources and scope

This skill is an original operational synthesis maintained by Harsh Makwana. It is not a reproduction of a single roadmap. The context lifecycle, modes, templates, 76-document integration and acceptance cases are repository-specific design choices, not claims that external sources mandate them.

## Conceptual and format references

- Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): finite context, context rot, just-in-time retrieval, compaction, structured notes and subagents.
- Anthropic, [Context engineering: memory, compaction, and tool clearing](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools): practical context management techniques. Provider-specific examples are not universal requirements.
- [Agent Skills specification](https://agentskills.io/specification): directory structure, frontmatter, references and progressive disclosure.
- Google, [Antigravity Agent Skills documentation](https://antigravity.google/docs/skills/): supported locations and skill loading; plugin validation warns for skill bodies above 24,000 bytes.
- Google, [Authoring Google Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills): skill bundles and global/workspace placement.

Platform documentation can change; verify exact locations, model limits and capabilities for the installed version before configuration. The skill is designed for portability; runtime behavior depends on the agent's support, permissions and ability to load references. Structural validation does not constitute runtime compatibility certification.
