# Database and concurrency debugging

## Preflight
Identify engine/version, environment, schema/migration revision, connection role, transaction isolation, ORM/driver, pool settings and affected invariants. Use synthetic fixtures; no production copy/export, destructive resets or schema changes without authorization. Compare query, bound parameter shapes, result counts, constraints, indexes and actual access policy. Redact connection strings and sensitive records.

## Diagnostic paths
- Missing rows: check tenant scope, soft delete, filters, joins, cache, replica lag, transaction visibility and RLS. Never disable RLS or switch to an unrestricted role as a fix.
- Duplicate rows: inspect unique keys, idempotency, transaction boundaries and concurrent insert races. A pre-insert existence check alone is not a durable uniqueness guarantee.
- Deadlocks/timeouts: examine lock order, transaction duration, pool saturation and competing operations. Use bounded engine-appropriate diagnostics and retries only for retry-safe transactions.
- Slow queries: inspect query shape, estimates, index use and actual data distribution. EXPLAIN ANALYZE executes the statement and can trigger side effects; use approved isolated tests. Even read queries may call functions or consume substantial resources. Do not assume rollback undoes external effects.
- Migration failure: compare schema history, locks, data preconditions, compatibility and rollback/forward recovery. Do not edit applied migration history blindly.

## Concurrency experiment
Use separate authorized synthetic sessions and a barrier to reproduce conflicting operations at controlled points; record observed ordering, affected rows, constraint errors and invariant after both settle. Limit concurrency and resource usage. Repeat boundedly. Verify chosen repair preserves tenant isolation, durable constraints and expected retry behavior.

## Exit
State actual cause/confidence, affected invariants and safe fix options. Test normal/negative/concurrent paths on isolated fixtures, including service-role versus user-role behavior if relevant. No production migration or restore without verified recovery and separate authorization. See [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html); select actual engine/version docs.
