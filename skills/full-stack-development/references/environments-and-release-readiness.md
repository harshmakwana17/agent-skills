# Environments, migrations and release readiness

## Environment agreement
Document local/test/staging/production endpoints, allowed operations, required configuration names, secret store, dependency/runtime versions, database isolation and provider sandbox mode. Do not copy production secrets/data into test. Use safe synthetic fixtures. Preserve existing lockfile and package manager; install only approved dependencies after development gate. Validate configuration at startup; fail safely when required variables are absent. Browser-exposed variables must be explicitly public and non-sensitive.

## Deployment compatibility
Record where frontend, server and jobs run, origin/session rules, build commands, migrations, artifact versions, health checks and rollback options. Check host runtime/edge limitations, request/body/time limits, persistent storage and region constraints. Keep server-only modules out of browser builds. Do not assume a platform supports long-lived connections or disk persistence.

For schema or contract changes plan backward compatibility: add compatible fields, deploy compatible readers/writers, migrate/backfill using bounded batches and verify counts/invariants, then remove old fields only after all consumers have migrated and owner approves. Test restore in nonproduction where possible. A code rollback may not reverse a destructive data migration; explicitly describe recovery, downtime and data-loss risks. Never run production migrations or destructive operations without separate authorization.

## Readiness review (not deployment permission)
Confirm approved baseline/scope, actual build/type/lint/test evidence, environment configuration, migration dry-run or review evidence, access/security tests, monitored metrics, error paths, backup/rollback, support ownership and known issues. Identify exact target and release authorization separately. If external actions are unapproved, stop after reporting readiness. Do not edit CI/branch protection, install hooks or create live services merely because release planning mentions them.
