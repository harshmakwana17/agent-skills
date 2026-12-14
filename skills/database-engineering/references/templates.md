# Reusable database engineering templates

These are sections to populate within existing canonical documents, not new mandatory files. Resolve actual project paths. Use actual evidence, DRAFT status until owner approval, and TBD for unresolved decisions. Never include secret values or private records.

## T01 — Data discovery and engine decision (DECISIONS / DATABASE)
- Question ID, requirement ID, owner, blocking phase, status, actual answer/evidence.
- Data entities, access patterns, workload, tenancy, privacy, retention, recovery.
- Current approved engine/version, driver, deployment and migration owner.
- Options (compatibility, cost, strengths, limitations), recommended proposal and rationale.
- Decision/delegation evidence, dependencies, revisit trigger and approval reference.

## T02 — Entity and relationship inventory (DATABASE)
| Entity | Source of truth / owner | Key | Related entity / cardinality | Lifecycle | REQ |
| --- | --- | --- | --- | --- | --- |
| TBD | TBD | TBD | TBD | TBD | TBD |
Add ERD, deletion rules and cross-tenant invariants. Identify all access patterns.

## T03 — Schema contract (DATABASE / API)
| Table/collection | Field/type | Required/default | Validation/constraint | Exposure/ownership | REQ |
| --- | --- | --- | --- | --- | --- |
| TBD | TBD | TBD | TBD | TBD | TBD |
Include identity, collation, timezone, precision, key/index references, version and compatibility notes. Distinguish logical and deployed schema.

## T04 — Data access and policy matrix (SECURITY)
| Actor | Resource / tenant | Operation | Expected allow/deny | Enforcement layer | Test ID |
| --- | --- | --- | --- | --- | --- |
| TBD | TBD | TBD | TBD | TBD | TBD |
Include anonymous, other tenant, member, owner, privileged service and migration roles; views, joins, export, realtime and indirect writes as applicable. Record rule revision, privilege bypass and expected field restrictions.

## T05 — Transaction/invariant specification (DATABASE / REQUIREMENTS)
- Invariant and REQ ID; conflicting operations; trusted actor/tenant.
- Transaction boundary, isolation, lock order, atomic operations and durable constraints.
- Idempotency identity, uncertain-commit reconciliation, retryable errors and bounded retries.
- External side effects/outbox/compensation; expected final state; concurrent test IDs.

## T06 — Query and index review (PERFORMANCE / DATABASE)
| Query ID / shape | Workload & fixture | Existing plan / index | Candidate change | Read benefit / write cost | Evidence |
| --- | --- | --- | --- | --- | --- |
| TBD | TBD | TBD | TBD | TBD | NOT RUN |
Capture safe diagnostic method, latency percentiles, rows scanned/returned, connection budget, lock cost, before/after comparable metrics and regression results. No raw private bind values.

## T07 — Migration change request (DECISIONS / DATABASE / DEPLOY)
- Change ID, prior/new revision, authorization, scope and environment.
- Schema diff, compatibility impact, dependencies, locks, downtime, data risks.
- Expand/backfill/validate/switch/contract sequence; batch/checkpoint design.
- Backup coverage and restore evidence; stop thresholds; rollback/roll-forward plan.
- Rehearsal result; separate live authorization; actual applied migration state; follow-up.

## T08 — Backfill/import reconciliation (DATABASE / TESTING)
| Batch / checkpoint | Input count | Valid / rejected | Written / skipped | Integrity / reconciliation | Status |
| --- | --- | --- | --- | --- | --- |
| TBD | TBD | TBD | TBD | TBD | NOT RUN |
Document source permission, mapping, deterministic identities, conflicts, concurrent-write strategy, retry limits, secure rejection handling and stop criteria. Counts alone are not enough.

## T09 — Backup and recovery runbook (MAINTENANCE / DEPLOY)
- Covered stores and exclusions; approved RPO/RTO; backup mechanism, frequency, retention and ownership.
- Secure location, encryption and access; recovery dependencies and isolated restore target.
- Restore procedure, consistency checks, app/policy tests, observed duration/recovery point.
- Escalation, go/no-go and separate production recovery authorization.

## T10 — Capacity and connection budget (PERFORMANCE)
- Assumptions: active users, actions/user/day, operations/action, peak factor, record sizes and growth horizon.
- Estimated ops, storage/index growth, read/write ratio; latency and availability targets.
- Runtime replicas × workers × pool limit, plus jobs/admin headroom; provider capacity and quotas.
- Measured baseline vs estimates, bottleneck, growth triggers, cost assumptions and revisit date.

## T11 — Database acceptance evidence (TESTING / QA)
| Test ID / REQ | Engine/version/environment | Setup and operation | Expected | Actual / evidence | PASS/FAIL/NOT RUN |
| --- | --- | --- | --- | --- | --- |
| TBD | TBD | TBD | TBD | Not executed | NOT RUN |
Include schema upgrade, constraints, transaction/concurrency, permissions, migration recovery and performance tests as applicable. State reasons for not-run and use approved synthetic data.

## T12 — Data handoff and release readiness (HANDOVER / PROGRESS)
- Approved scope/revision, changed files, schema status, migration generated/rehearsed/applied and actual target.
- API and app compatibility, permissions, operational dependencies, version and ENV names only.
- Actual test summary, remaining risks, rollback/restore evidence, owners and pending approvals.
- Updated canonical docs, requirement/task traceability, next checkpoint. No automatic deployment.
