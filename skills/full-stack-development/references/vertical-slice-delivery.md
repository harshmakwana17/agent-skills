# Vertical slice delivery

A vertical slice is a user-visible outcome with all required layers, not a set of unrelated frontend and backend tasks. A backend-only slice can be appropriate if its explicit outcome is an internal service; do not invent a UI.

## Slice specification
For every slice identify requirement ID, approved revision, actor, preconditions, positive/negative outcomes, UI states, API contract, domain invariants, persistence and migration needs, permissions, external effects, tests, rollout and rollback. Link affected files and dependent slices. Identify decisions not yet approved and block those paths. Plan test data and environment without secrets.

## Example: workspace project creation
Illustrative, not a new product requirement.
- REQ-PROJ-01: authorized member creates a project within their workspace. Clarify naming, uniqueness, quotas, roles, empty list and cancellation with owner first.
- UI: approved form, client validation for feedback, pending state, no duplicate accidental submit, field-level errors, success only after confirmed result; original typography and color-only button hover. No fake item persisted in a production list.
- Contract: POST project input with allowed fields, server-derived actor, workspace membership checked; success returns safe project DTO, failure maps to documented error semantics.
- Server: enforce role and quota, normalize name as approved, authorize requested workspace, use atomic constraint/transaction for conflicting writes. Do not trust client-supplied role or limit.
- Data: appropriate foreign key/unique constraint/index; if changed schema, migration and safe recovery plan.
- Tests: owner/member success, unauthenticated and unauthorized cross-workspace access, invalid fields, duplicate/retried request, concurrent quota boundary, API failure and UI recovery, refresh shows actual saved project.
- Done: evidence from real isolated persistence and browser journey, no unexpected feature changes, docs synchronized. Mock response alone is not done.

## Implementation order
1. Read approved slice and current implementation. Trace existing requests, database and UI.
2. Agree contract and migration sequencing before editing consumers. Write tests around domain and permissions.
3. Implement necessary persistence, service and transport; verify isolated path. If provider unavailable, explicitly label sandbox/mock coverage and unresolved integration.
4. Connect UI states and interaction; reconcile stale responses and optimistic updates. Confirm navigation and direct refresh work.
5. Run cross-layer tests including direct API access independent of UI, persistence across sessions, failure/rollback and regression. Compare actual data to expected.
6. Review diff and docs. Record exact commands/results, untested cases and approvals. Mark partial work accurately. Do not commit, push or deploy without separate authorization.
