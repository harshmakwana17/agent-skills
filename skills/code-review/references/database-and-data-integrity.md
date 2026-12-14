# Database and data integrity review

Identify database engine/version, ORM/driver, schema, migration history, role model, tenancy and access paths. Don't force relational assumptions on document databases or treat managed services as identical.

## Integrity and authorization
- Check primary/foreign keys, uniqueness, nullability, domain checks and referential actions against actual business invariants. Inspect indexes and query shapes. App-level existence checks are not sufficient for concurrent uniqueness; require durable constraints or engine-appropriate atomic operations.
- Trace transaction scope and isolation for multi-step mutations, counters, quotas and payments. Inspect lost updates, race conditions, deadlocks, retry scope, external side effects inside transactions and uncertain commits. Confirm actual engine behavior before reporting.
- Verify tenant-scoped reads/writes, nested relations, exports, caches and privileged paths. PostgreSQL/Supabase policies and privileged roles differ from Firebase client security rules and server SDK access; don't assume all paths enforce the same restrictions. Inspect policy configuration and test multiple synthetic identities.
- Review soft/hard deletion, cascade behavior, retention, audit data and backup implications. Never propose reset/truncate as an ordinary bug fix. Preserve user records and approved retention.

## Performance and migrations
Check N+1 queries, unbounded scans, pagination, connection management, indexes vs write overhead, lock duration, schema drift and migration ordering. Query performance requires representative workload and execution evidence. `EXPLAIN ANALYZE` executes the statement; avoid risky commands and production experiments. Use safe read-only plans and isolated representative test data when authorized.

For migration review inspect backward compatibility, defaults, null backfills, constraints, deployment order, rollback/roll-forward, backup and restore evidence. Require separate approval for live migration or destructive action. Existing backups alone do not prove recoverability. Review migration scripts without executing them by default.

## Test scenarios
Concurrent insert for same unique key, transaction failure mid-operation, tenant A querying tenant B, revoked membership, deleting parent with children, migration of representative old rows, rollback/restore on isolated environment. Record engine/version, isolation mode, setup and actual output. Do not claim a migration passed from schema inspection alone.
