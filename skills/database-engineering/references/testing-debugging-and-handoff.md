# Testing, debugging and handoff

Use approved isolated engine/version and synthetic fixtures. Do not substitute SQLite tests for PostgreSQL/MongoDB/Firestore semantics or mocks for integration proof. Record command, environment, version, fixture shape, requirement ID, expected/actual result and evidence (redacted). Distinguish static analysis, unit, integration, concurrency, security, migration, performance and recovery tests. No live load tests without approval.

| Test group | Minimum when relevant |
| --- | --- |
| Schema | Fresh migration, upgrade from supported baseline, drift inspection, types/defaults/constraints |
| Integrity | Duplicate keys, orphan FK, null/invalid inputs, precise currency and timezone boundaries |
| Concurrency | Two sessions attempt same key/quota/version; expected final durable state |
| Transaction | Failure midway, rollback, retryable conflict and uncertain commit reconciliation |
| Access | Anonymous, member, other tenant, privileged role; CRUD, joins, bulk, views/rules |
| Contracts | API serialization, null/error mapping, old/new client compatibility |
| Migration | Resumable interrupted backfill, lock/load budget, validation/recovery rehearsal |
| Performance | Same workload before/after, plan evidence, latency, query count, storage/write cost |
| Recovery | Restore in isolation, integrity, policy and app verification; measured RPO/RTO |

## Debug workflow
Reproduce safely; inspect error class, query shape, schema/migration state, role, transaction and environment. Trace request to durable state. Do not expose raw secrets or personal records. Form hypotheses, use minimal safe diagnostics and distinguish missing permission from absent data. For a bug within approved scope implement minimal fix and add regression test. If business rule/schema changes, reopen documentation approval. Never disable RLS/FK/uniqueness, delete records or reset DB to resolve an unexplained error.

## Completion and handoff
Provide affected requirement/task IDs, schema revision and changed files, generated vs applied migrations and authorized target, data risks, API impact, access matrix test results, actual metrics and evidence, rollback/restore status, unresolved issues and next actions. Update canonical docs only with verified facts. Mark every skipped check NOT RUN with reason. Reconcile actual state in PROGRESS, TASKS, CHANGELOG and MEMORY; keep approved requirements unchanged unless revised with approval. Release/production migration needs separate explicit owner authorization.
