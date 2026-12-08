# Lifecycle, traceability and change management

## State transitions
DISCOVERY → BOOTSTRAP ↔ REFINE → APPROVAL → IMPLEMENT → VERIFY → SYNC → RELEASE (if requested) → maintenance. RESUME is an entry point from any checkpoint; discover state, then return to the correct authorized stage. CHANGE-REQUEST interrupts affected approved work and returns it to refinement and approval. If blocked, record the reason, preserve the work and stop the affected writes. Never jump from discussion to implementation.

## Discussion loop
The [requirements-discovery.md](requirements-discovery.md) protocol is mandatory: inspect known context, audit missing fields and decisions across required docs, ask targeted questions, persist answers and cross-check dependencies after each reply. Do not proceed merely because the owner stopped providing new details.
For every new project, capture the initial idea and create authorized drafts immediately rather than waiting until every question is answered. Ask about audience, outcomes, core features, exclusions, user roles, flows, design direction, constraints, integrations and delivery expectations in small batches. Present alternatives with trade-offs only when consequential. Separate owner decisions, proposed choices and research facts. When the owner says “not this, do that,” record the correction in the relevant draft, update dependent sources, and summarize exactly what changed and what is still open. Do not interpret tentative feedback as final approval. No app scaffolding or dependency installation in this loop.

## Requirement traceability
Use stable IDs such as REQ-001 (behavior), NFR-001 (quality), DES-001 (design), DEC-001 (decision), TASK-001 (work), TEST-001 (verification), CR-001 (change). Keep the canonical requirement text in one source and use IDs elsewhere. Define given/when/then or measurable criteria; no unsupported numerical targets. The task plan links to approved requirements and tests. Test results distinguish actual evidence from plans. Record removed/deferred requirements rather than recycling IDs. Preserve history through existing Git or an approved revision log.

Example (illustrative only): REQ-004 allows users to switch between approved themes; DES-002 defines token mappings; TASK-012 implements the toggle; TEST-007 verifies keyboard use and persistence. If user feedback changes the persistence requirement, reopen REQ-004 and impacted design/test docs before changing code.

## Approval record
Each request for approval names baseline revision, plan revision, exact phase or task scope, unresolved future-only items and risks. Record the user's explicit approval with date/source reference when available; do not invent IDs or store full private messages. Approval for a PRD alone does not authorize coding; approval of both baseline and implementation plan is required. Approval for coding does not authorize commit, push, production changes or deployment. If the owner approves only part of a plan, record that subset and block the rest. If the plan or baseline changes materially, mark affected authorization stale. If the history is unavailable in a new session, recover verifiable decision evidence or ask the owner again.

## Change request lifecycle
Draft → impact assessed → proposed docs revised → waiting for owner → approved/rejected/deferred → in implementation → verification → closed. Track requested outcome, baseline revision, affected requirements, affected docs, affected files/modules, migration risks, dependencies, revised acceptance criteria, scope exclusions and rollback plan. Keep approved documents unchanged while drafting proposals (use a separate proposed revision or a clearly marked change record); after approval promote the exact approved revision. If a later correction changes the proposal, re-request approval. Record a rejected change as rejected, not implemented.

## Code/document discrepancy
Classify: defect against approved behavior, inaccurate actual-state doc, unapproved behavior, or requirement ambiguity. For defects, restore approved behavior within explicit scope and verify regression. For incorrect progress/test records, update factual records from evidence. For unapproved behavior or ambiguous requirements, do not silently rewrite code or approved docs; report the conflict and resolve with the owner. Do not backfill approvals.

## Resume and handoff
Read project instructions, README index, PROJECT-STATE, relevant decisions/tasks/progress, approved docs and current Git status. Check current branch, head, local modifications and pending tests using available tools. Reconcile stale summaries with current evidence. Do not resume implementation from a stale checkpoint or unrelated workspace. Context Engineering may assemble a compact task packet. Reuse still-valid scope; if no approval can be verified, return to APPROVAL. Keep unresolved issues, failed attempts, test outcomes and the next bounded action in the handoff.

## Release and maintenance
Validate actual build, functional QA, performance, security, accessibility, SEO and migration/rollback readiness as applicable. Use planned vs observed results accurately. Present release checklist, blocking issues, approved version and recovery path. Obtain separately scoped release authorization before external writes. After release, verify environment/version and smoke tests when tools permit. Update deployment/handover/maintenance records. If blocked, report not released. Do not make live changes to recover from an incident without authority.
