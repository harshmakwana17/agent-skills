# Safe migrations, backfills, imports and deletion

## Preflight (mandatory)
Identify environment/account/project, actual engine/version, migration history, schema drift, table sizes, dependencies, active application versions, permissions, expected lock/duration, downtime budget, storage headroom and backup/recovery evidence. Classify additive vs incompatible vs destructive; document affected requirements, proposed diff and test plan. Generate/review migration only after approved implementation scope; execute on isolated test target after verifying identity. Live execution requires separate explicit authorization and a go/no-go record. Never assume a connection named dev is safe; verify actual target without exposing connection strings.

## Expand / backfill / switch / contract
1. Expand: add compatible schema, nullable fields or new structures, assess lock/table rewrite behavior. Use online/concurrent features only when supported and understand transaction limitations.
2. Backfill: deterministic bounded batches and checkpoint, idempotency, progress and throttle. Handle concurrent writes via approved dual-write or reconciliation strategy. Preserve old readers/writers.
3. Validate: compare row counts, missing/null values, uniqueness, orphan relationships, tenant scope and business invariants; use content reconciliation where counts alone are insufficient. Monitor locks/replication/disk.
4. Switch: deploy compatible approved app and read/write contract after rehearsal; observe and reconcile. No deployment without separate authorization.
5. Contract: remove old schema/data only in a separately approved destructive step after compatibility window, retention check and recovery readiness. Never discard previous data early.

Engine DDL semantics vary: PostgreSQL concurrent index creation has transaction restrictions; MySQL online DDL options may still lock; SQLite rebuilds may require special handling; document stores require schema version compatibility. Confirm actual version. No migration squashing or editing applied history without an approved coordinated plan. Do not blindly mark migrations applied to clear errors.

## Import/export and retention
Use approved schema mapping, encoding, stable identity, conflict policy, validation, dry run and bounded batches. Reject/quarantine invalid records securely, record counts without leaking contents. Never import production dumps into unsecured environments. For deletes define authorization, retention/legal holds, soft vs hard delete, dependent records, external object cleanup, audit and backup retention. Test on synthetic fixtures. Production deletion/export requires explicit scope and authorization; do not treat permission to code as permission to operate.

## Recovery
Document stop conditions, responsible owner, transaction behavior, restore point, rollback/roll-forward compatibility and data-loss risk. A down migration can be destructive; prefer a tested recovery path. On failure stop further changes, inspect actual applied state and do not automatically reset, rerun or mark success. Record evidence and ask for authorization for recovery actions affecting live data.
