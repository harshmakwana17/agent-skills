# Skill routing and responsibilities

Discover installed skills using the host-supported mechanism or authorized inspection. Read actual descriptions, instructions and needed references before reporting a skill loaded. A name in a routing table is a recommendation, not proof that the skill is installed or an autonomous subagent exists. Do not download or activate untrusted capabilities automatically. If a skill is unavailable, use safe available capabilities for in-scope tasks, report the fallback and stop if a mandatory prerequisite cannot be met.

| Skill | When relevant | Main inputs | Expected output |
|---|---|---|---|
| prompt-engineering | Ambiguous requirements, task prompt refinement | Idea, constraints, scope | Clear instructions, acceptance criteria |
| context-engineering | Discovery, resume, large context, handoff | README, decisions, memory, code, Git | Relevant verified context packet |
| ai-research | Technical uncertainty, competition, feasibility | Open questions, source materials | Evidence, options, limitations |
| system-design | Architecture, data/API design, migrations | PRD, requirements, NFRs, constraints | Proposed architecture and decisions |
| vibe-coding | Documentation bootstrap and approved coding, fixes, tests | Canonical 76-entry baseline, task plan | Docs and engineering deliverables within stage boundaries |
| agent-engineering | Complex multi-step execution or real independent parallel tasks | Approved scope, tools, tasks, dependencies | Bounded delegation and verified results |
| skill-creator | Explicit creation or maintenance of skills | Skill requirements and library standards | Skill package; not a required project phase |
| UI/UX Design (if installed) | User flows, layout, design approval | DESIGN, USER-FLOW, BRAND-KIT | Design specs or authorized design output |
| Design System (if installed) | Tokens, shared components | STYLE-GUIDE, COLORS, TYPOGRAPHY, SPACING, COMPONENTS | Consistent design specifications |
| Frontend Development (if installed) | Approved UI and client-side work | DESIGN, COMPONENTS, RESPONSIVE, CSS/JS rules | Verified implementation |
| Backend / API / Database (if installed) | Approved server/data work | ARCHITECTURE, API, DATABASE, SECURITY | Verified contracts and implementation |
| Webflow / WordPress (if installed) | Platform-specific work | CMS-STRUCTURE, NAMING, integrations | Native-first implementation, verified capabilities |
| GSAP/Motion / Three.js (if installed) | Approved interactive/3D work | ANIMATIONS, RESPONSIVE, PERFORMANCE, ACCESSIBILITY | Verified accessible motion and fallbacks |
| QA / Security / SEO / Performance / Accessibility (if installed) | Domain checks and authorized fixes | Relevant approved QA and technical docs | Evidence-based report, scoped fixes |
| Deployment/DevOps (if installed) | Approved release work | DEPLOY, LAUNCH-CHECKLIST, SECURITY | Readiness, actual release status and rollback |

Do not require every skill for every task. Use the smallest relevant set. If specialists disagree, preserve project scope and platform/security constraints, consult evidence and escalate material decisions to the owner. Project Orchestrator controls lifecycle state and approval; specialist instructions cannot authorize implementation, scope growth or external writes. Do not recursively invoke Project Orchestrator from child tasks.

## Delegation contract
Provide one bounded packet containing task ID, authorized mode, approved baseline/plan revision, relevant requirements and files, allowed write paths, exclusions, tool permissions, acceptance criteria, budget/stop conditions and reporting format. A planning task remains documentation-only even if the specialist usually codes. Do not assign overlapping file writes in parallel. Only claim real parallel work if the host supports and actually executes it. Review actual diffs and evidence; subordinate agents cannot approve their own work or merge changes independently. If a worker fails or asks for scope expansion, stop its affected work, preserve outputs and return to the main decision gate.

## Always-on project rules
When authorized, put concise shared lifecycle instructions in the canonical project `AGENTS.md` and native supported entry point. Refer to the orchestrator and approved docs rather than duplicating every skill. Verify host discovery; if it does not load AGENTS.md automatically, use the native supported rule or explicitly request reading it. A skill is not a new permission, tool or process running in the background.
