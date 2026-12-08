# Sources and design provenance

Author: Harsh Makwana | Version: 1.0.0

This bundle uses the following public technical references, checked on 2026-12-08. It is an original operational synthesis, not a reproduction of a provider guide. No Agent Engineering PDF was provided. Previous Vibe Coding, Prompt Engineering and Context Engineering bundles inform the integration boundaries, not the external technical claims.

- [Agent Skills specification](https://agentskills.io/specification): directory format, YAML fields, naming and progressive disclosure.
- [Google Antigravity Agent Skills documentation](https://antigravity.google/docs/skills/): supported bundle layout, activation, workspace/global installation, preloaded body and per-read size limits. Verify the installed host/version before configuration.
- [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents): distinction between workflows and agents and common orchestration patterns.
- [OpenAI Agents SDK documentation](https://openai.github.io/openai-agents-python/): examples of tool calling, orchestration, handoffs, guardrails, approvals and tracing in a specific SDK. This skill does not require that SDK.
- [MCP security best practices](https://modelcontextprotocol.io/specification/latest/basic/security_best_practices): protocol-specific authorization and integration security considerations. Follow the matching protocol revision.

The execution modes, default read-only delegation, project approval boundaries, test matrix, templates, budget examples and integration with the existing 76-entry documentation baseline are design choices for this skill library. They are not claims that every host enforces these policies. Actual enforcement requires a compatible runtime and configured controls.

Structural validation is distinct from running a real agent. The runtime acceptance cases are proposed tests until executed in an authorized environment.
