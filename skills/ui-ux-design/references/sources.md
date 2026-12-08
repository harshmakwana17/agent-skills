# Sources and compatibility

References consulted during authoring (December 8, 2026):
- Agent Skills open specification and repository: https://agentskills.io/specification and https://github.com/agentskills/agentskills — metadata, skill layout and progressive disclosure.
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/ — normative web accessibility success criteria. Check applicability and exceptions before claiming compliance.
- W3C WAI overview of WCAG 2.2 changes: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ — target size, focus and other changes.
- Nielsen Norman Group, usability heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/ — usability review framework, credited to Jakob Nielsen.
- Nielsen Norman Group, heuristic evaluation: https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ — evaluation approach and limitations.
- GOV.UK Service Manual, learning about user needs: https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs — research and user needs.

Project-specific basis: local Agent Skills complete update v1.1.0 archive, Project Orchestrator SKILL.md and skill-routing reference, project-template manifest with 76 logical entries. Those documents establish lifecycle and path conventions; this package adds a specialist workflow without modifying them.

The skill uses ordinary Markdown, standard YAML metadata and relative reference links. It is intended for hosts supporting Agent Skills, including Antigravity, Claude Code, Cursor and Codex where compatible. Actual loading and tool availability vary by host/version; verify locally. No required vendor-specific tools, scripts, dependencies or external permissions. The local library uses a conservative 24,000-byte main-body budget and fewer than 500 lines; this is a library portability rule, not a universal platform guarantee. Structural checks are not runtime behavioral validation.
