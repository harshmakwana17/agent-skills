# Sources and compatibility

## Project-specific sources
- Owner's approved documentation-driven lifecycle discussion: idea, iterative feedback, complete Markdown baseline, approval before development, skill selection and documentation-first changes.
- Existing local `vibe-coding-skill.zip` and `agent-skills-update-v1.1.zip`: the 76-entry documentation and agent-system baseline. The v1.1.0 mandatory documentation reference is reproduced unchanged inside the bundled fallback snapshot (with a provenance header). Prefer the installed approved version. No other skill was edited.
- Existing local Prompt Engineering, Context Engineering, Agent Engineering, AI Research, Skill Creator and System Design skill instructions and library standards: responsibilities, portability and separation of concerns. Installed availability is not assumed.

## Format and host references
- Agent Skills open specification: https://agentskills.io/specification and https://github.com/agentskills/agentskills
- Google Antigravity Agent Skills documentation: https://antigravity.google/docs/skills/
- Google Antigravity getting started: https://codelabs.developers.google.com/getting-started-google-antigravity

Checked 2026-12-08 for open skill format and Antigravity discovery paths. Antigravity documents workspace `.agents/skills/<name>/` and global `~/.gemini/config/skills/<name>/`. Confirm actual host version and path before installing. The library's main-body policy is under 24,000 UTF-8 bytes and under 500 lines; Antigravity documents a 24,000-byte body validation warning. This is not a guarantee of execution on every host.

## Design additions
PROJECT-STATE.md (additional to the 76 baseline), revision-specific approvals, traceability IDs, change-request workflow, task routing, status reporting and acceptance scenarios are orchestration design choices based on the owner's requested workflow. The skill is instructions only. Full 76-file reusable templates, project initializer, executable documentation validator, Git/CI enforcement and host runtime tests are separate future work. No external repository was modified by creating this bundle.

## v1.1.0 requirements discovery update
Based on the owner’s explicit request for proactive missing-information questions and immediate documentation updates after each answer. Adds an interview and semantic gap audit protocol and 12 planned runtime cases; retains the original baseline snapshot and all earlier approval and permission constraints. No runtime test is claimed.
