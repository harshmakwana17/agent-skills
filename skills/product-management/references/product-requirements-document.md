# Product requirements document (PRD)

Reuse canonical PRD.md. Include product overview, vision, problem and evidence, target audience, goals and non-goals, scope, user journeys, functional/nonfunctional requirements, business rules, edge cases, data/permission requirements, dependencies, risks, success metrics, release and verification plan. Add owner, revision, status and approval record.

Use stable IDs (GOAL-001, FR-001, NFR-001, RULE-001, AC-001). Map each requirement to source, user outcome, priority, acceptance tests, owner and dependencies. Distinguish confirmed from proposed and unresolved. Avoid conflating design alternatives with requirements; specify behavior and constraints, then ask engineering to evaluate implementation. Resolve contradictions and keep history; do not silently overwrite approved decisions.

Example: FR-001: an authenticated owner can save an edited snippet in their workspace. RULE-001: members without write permission cannot save. AC-001: given a valid owner and edited snippet, when save succeeds, then reload shows the stored version; unauthorized request returns the approved error without mutation. Add failure/retry, concurrency, data retention and accessibility criteria where applicable.

Before approval review scope, feasibility, risks, security, privacy, accessibility, metrics and tests. Unknown critical rules block affected implementation. Obtain explicit approval for exact document revision and implementation plan, not just a broad idea. See [templates](templates.md) and [handoff](documentation-and-engineering-handoff.md).
