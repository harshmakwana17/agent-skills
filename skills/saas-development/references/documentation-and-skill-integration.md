# Documentation And Skill Integration

## Purpose and prerequisites
Resolve canonical Vibe Coding baseline and Project Orchestrator gate before coding. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Map all 76 logical entries to actual paths/statuses; reuse existing docs; add page/component specs; track open questions in DECISIONS.md; route only to available specialist skills.

## Example acceptance scenario
Existing equivalent DATABASE document exists; map it rather than creating a competing copy.

## Deliverables and verification
README index, revisioned gate report and specialist task packet. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Canonical integration verified 2026-12-15
Read-only inspection of the CoreKit repository (`harshmakwana17/corekit`) included `skills/vibe-coding/SKILL.md`, `skills/project-orchestrator/SKILL.md`, `references/baseline-snapshot.md`, `references/documentation-gate.md` within Project Orchestrator, and `docs/SKILL-STANDARDS.md`. Vibe Coding inspected version is 1.0.0 (baseline in section 7); Orchestrator 1.1.0 references its pinned Vibe Coding 1.1.0 snapshot. Resolve the actual approved installed version first; disclose snapshot fallback and reconcile conflicts before coding.

| Baseline IDs | Canonical area | SaaS additions to existing records |
| --- | --- | --- |
| 1–8 | Root context | README index, task/approval state, progress |
| 9–20 | Planning | Product, plans, tenancy, ADR, requirements |
| 21–31 | Design | Dashboard, roles, UI states, accessibility |
| 32–42 | Content/SEO | Public/private routes, metadata, schema |
| 43–53 | Coding | API, database, auth, billing, integration and secret names |
| 54–63 | Quality | Tenant/payment tests, recovery, release, security |
| 64–74 | Agent system | Native supported configs or inert templates |
| 75–76 | Root context | PROMPTS and MEMORY without secrets |

Use Project Orchestrator requirements-discovery and documentation-gate references; maintain PROJECT-STATE where applicable, page/component specs for large projects, question register in DECISIONS and approved governance records if available. Do not invent names or contents for the six additional governance templates mentioned in planning; their exact registry was not independently retrieved. Do not create 76 project documents inside this skill package. Track each actual artifact as READY/TBD/N/A/BLOCKED and approval separately. Resolve all implementation-blocking unknowns before coding. Missing tools are limitations, not permission to bypass gates.

## Specialist routing
Product/Project Management: scope and roadmap; System Design: architectural decisions; Frontend/Backend/Full Stack/Database/API Development: approved implementation; Authentication & Authorization: access; Third Party Integration: provider contracts; UI/UX: design; Security Audit and Software Testing: evidence; Technical SEO: search; Technical Documentation: canonical records; Git & GitHub and Deployment & DevOps: separately approved operations; Content & Copywriting and Client Communication: messaging. Discover actual installed skill IDs and versions before invoking; never claim a specialist ran without evidence.
