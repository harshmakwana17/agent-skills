# Database Performance

Inspect database engine/version, schema, indexes, constraints, RLS/grants, query patterns, ORM, transaction semantics, data distribution and connection pool. Use existing read-only statistics and authorized synthetic/staging datasets representative of cardinality and skew. Redact query parameters and customer data. Never disable RLS, constraints or transaction safeguards for speed.

## Query investigation
- Rank by total time, call count, tail latency, lock waits and affected journey, not one slow sample. Identify N+1 requests, full scans, poor selectivity/cardinality estimates, sorting/spill, inefficient joins, lock contention and pool waits. Compare query count and actual transferred rows.
- Use engine-specific plain EXPLAIN for planned access paths where permitted. EXPLAIN ANALYZE executes the statement, can consume resources and may mutate data; use only specifically authorized safe statements in isolated environments. Even rollback cannot undo every side effect (external calls, sequence changes). Do not run it blindly against production. Check profiling overhead and plan cache behavior.
- Evaluate indexes using predicates, joins, sort order, selectivity, actual plan and read/write tradeoffs. Composite ordering, partial/covering indexes and concurrent creation depend on engine/version. Avoid redundant indexes; assess migration locks, disk, replication and maintenance overhead. Schema/index changes require approved migration and recovery plan.
- Batch or preload related data to remove proven N+1, but avoid huge joins or unbounded result sets. Use stable pagination with deterministic tie-breakers where appropriate; preserve ordering and API compatibility. Projection must retain fields required by permissions/business logic. Use parameterized queries.
- Size connection pools relative to worker count and database limits; measure wait time and saturation. Preserve transaction isolation, retry semantics and idempotency. Avoid caching stale entitlement or authorization decisions. Review cross-tenant indexes and cache keys without leaking data.

## Verify
Record plan before/after, dataset/fixture characteristics, query counts, latency distribution, rows, locks, resource overhead and migration plan. Test positive/negative authorization, tenant isolation, constraints, concurrent writes and rollback. If data or permissions missing, provide hypothesis and measurement plan rather than declaring an index will fix the problem. See [sources.md](sources.md).
