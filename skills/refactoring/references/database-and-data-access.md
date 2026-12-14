# Database and data access

Data access refactoring preserves result semantics, security, concurrency and transaction guarantees. Inspect database engine/version, ORM, schema, policies, indexes, migrations and existing callers. Do not treat a migration or production query as harmless cleanup.

## Before extraction
Map SQL/ORM query shapes, parameter binding, tenant filters, row-level security, selected fields, joins, order and tie-breakers, null semantics, collation/timezone, soft deletion, pagination, locking, isolation, transaction ownership and error handling. Capture representative fixtures and known query behavior; use synthetic data or authorized redacted read-only evidence.

## Safe changes
- Extract repository/query helpers only for equivalent intent; keep filters and permissions mandatory. Preserve parameterized statements and avoid string-interpolated queries. Do not bypass RLS or switch to a privileged client just for reuse.
- Preserve selected fields, duplicate/missing-row behavior, order, pagination boundaries and decimal precision. Do not replace left join with inner join, count with distinct count, or null with default value unless separately approved behavior change.
- Preserve transaction context through helper calls. Do not accidentally open a second independent transaction, release locks early or parallelize dependent writes. Keep optimistic concurrency and idempotent semantics.
- Avoid introducing N+1 queries or broad unbounded fetches. Measure comparable query count and plans in authorized safe environments; do not run write-executing EXPLAIN ANALYZE on production data. Optimization with index/schema changes requires separate migration plan and authorization.
- No live data reset, deletion, credential changes or schema migration under ordinary refactoring. A required migration must define compatibility, backup/restore, forward/recovery strategy, locks, data validation and separate approval. Do not assume every migration is reversible.

## Verify
Compare result rows including nulls, empty, duplicates, ordering, pagination, edge decimals and dates. Test concurrent updates, constraint errors, rollback, denied tenant access and permissions. Use same engine/version and transaction settings where possible. Document when mock tests cannot establish actual database equivalence. Report actual query metrics only when measured under comparable conditions.
