# Reusable full-stack templates

Use these as sections in canonical project docs and task records; do not create duplicate documents merely to use a template. Fill with verified project-specific information; unknowns stay TBD with a question ID, non-applicable items need a reason. Never self-approve.

## 1. Requirements discovery record (DECISIONS / PRD)
```text
Question ID / requirement IDs:
Question / decision owner:
Existing evidence / confirmed constraints:
Options and trade-offs / recommended option:
Answer or bounded delegation / evidence:
Affected canonical docs and dependent decisions:
Status: open | proposed | resolved | deferred
Blocking scope / next action:
```

## 2. Stack and topology decision (ARCHITECTURE / DEPENDENCIES)
```text
Frontend language / framework / version / rendering:
CSS technology / tokens / font approval:
Backend language / runtime / framework / version:
Database / driver / ORM / migration tool:
API protocol / contract owner / auth model:
Repository and hosting topology / environment boundaries:
Compatibility evidence / alternatives / costs / constraints:
Decision IDs / approval revision / unresolved blockers:
```

## 3. Vertical slice packet (TASKS / REQUIREMENTS)
```text
Slice ID / requirement IDs / approved baseline:
User-visible outcome / actors / preconditions:
Included scope / exclusions / dependencies:
UI states and approved interaction behavior:
API contract and data invariants:
Access matrix / external effects / transaction semantics:
Migration and rollback / allowed write paths:
Acceptance tests / environment / performance targets:
Owner approval evidence / stop conditions:
```

## 4. Shared contract (API)
```text
Contract ID / version / owning module:
Method/route or event / consumers:
Identity / action / tenant / object / field rules:
Input schema / bounds / validation:
Output DTO / status and errors:
Pagination / ordering / cache scope:
Timeout / idempotency / retry / compatibility:
Fixtures and contract tests / source artifact path:
```

## 5. UI state and interaction matrix (COMPONENTS / ANIMATIONS)
```text
Component / requirement / design reference:
Default, loading, empty, error, success and denied states:
Approved typography and token references:
Button hover: color-only; stable dimensions:
FAQ/menu enter and exit behavior:
Drawer side/mode / responsive handling:
Keyboard/focus/reduced-motion behavior:
API state mapping / stale request and rapid reversal handling:
Acceptance test IDs:
```

## 6. Permission and tenancy matrix (SECURITY)
```text
Actor | Resource | Action | Object/tenant scope | Allowed fields
Enforcement point(s):
Identity source / revocation behavior:
Cache, storage, jobs and realtime scope:
Positive test / negative direct API test:
Evidence / open risk:
```

## 7. Persistence and migration plan (DATABASE)
```text
Schema revision / affected records / requirement:
Constraints and invariants / transaction boundary:
Concurrent write and conflict policy:
Old/new client and server compatibility:
Expand / backfill / verify / contract steps:
Test environment / backup / restore evidence:
Rollback limitations / data-loss risk:
Production authorization: pending unless explicitly granted
```

## 8. External integration record (INTEGRATIONS)
```text
Provider / purpose / approved environment:
Permissions / configuration names only:
Data sent / retention / privacy / cost:
Request timeout / retry / deduplication:
Webhook authenticity / event reconciliation:
User-visible pending, success and failure states:
Sandbox and mock evidence / remaining live checks:
Live authorization: pending unless explicitly granted
```

## 9. End-to-end test matrix (TESTING / QA-CHECKLIST)
```text
Requirement ID | Test ID | Layer | Preconditions | Expected outcome
Actual observation / command / exit code / artifact:
Environment / fixture / browser / version:
Status: passed | failed | blocked | not run
Mock vs real isolated/sandbox evidence:
Regression coverage / open risks / next action:
```

## 10. Cross-layer defect report (BUGS / KNOWN-ISSUES)
```text
Defect ID / expected approved behavior:
Actual behavior / reproduction / sanitized inputs:
Request correlation / affected layers:
First violated contract / suspected cause / evidence:
Authorized fix scope / required new approvals:
Targeted and regression tests / outcomes:
Remaining risks:
```

## 11. Release readiness record (DEPLOY / LAUNCH-CHECKLIST)
```text
Approved scope / build artifact and revision:
Target environment / compatibility window:
Build and test evidence / security verification:
Migration plan / backup and rollback evidence:
Observability / smoke tests / stop conditions:
Known risks and unresolved requirements:
Separate release authorization / actual status:
```

## 12. Integration handoff (PROGRESS / TASKS / MEMORY)
```text
Baseline / task IDs / scope approved:
Skills actually used / fallback or unavailable capability:
Changed files / contract revisions / dependencies:
Implemented behavior / verified behavior:
Tests passed, failed, blocked, not run / evidence:
Updated canonical docs / open decisions:
Risks / pending approvals / next task:
Git and deployment actions actually performed (if authorized):
```
