# Backup, restore and database operations

Define RPO (maximum acceptable data loss) and RTO (maximum acceptable recovery time) with owner. Inventory critical stores, schema/migrations, object storage, auth/config and keys needed for restoration. A managed database backup may not cover all application assets. Verify plan-specific retention, point-in-time recovery, region and restore limitations. Replication is not a substitute for independent backup; accidental deletes can replicate.

## Recovery plan
- Choose approved logical/physical backup or provider-managed mechanisms for engine/version and workload; schedule according to RPO. Record retention, encryption, restricted access, storage location and integrity checks.
- Define restoration dependencies, target environment, version/extensions, identity/permissions, encryption key access, app compatibility and cutover method. Never overwrite production to test a backup.
- Rehearse restoration to isolated authorized environment with synthetic or approved sanitized data. Validate schema, constraints, record reconciliation, application reads/writes, policies and observed restore time. Measure recovery point, not merely job status. Document failed or unavailable checks honestly.
- Incident recovery: identify affected environment, stop unsafe operations, preserve evidence, identify safe recovery point, assess impact and get separate live-action approval. Restore/roll forward according to approved runbook; reconcile operations and verify before reopening traffic.

## Monitoring
Track disk and growth, connection usage, query latency, locks/deadlocks, transaction failures, replication lag, cache hit rates where relevant, backup age and failed jobs. Define owner, threshold, action and escalation; avoid sensitive query/record logging. Schedule maintenance only with authorization, validate effects and monitor impact. For SQLite ensure backups use supported consistent mechanisms rather than copying a live file while ignoring WAL. Verify actual managed service coverage (database vs files). Document RPO/RTO targets separately from measured exercise results. Do not claim backup tested without a restore.
