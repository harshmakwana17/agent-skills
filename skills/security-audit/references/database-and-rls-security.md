# Database grants, policies and isolation

## Review
Inspect actual database/version, schema, roles, grants, connection identities, migrations and data-flow paths. Separate anonymous, authenticated, runtime service and migration/admin roles; runtime credentials must not inherit unnecessary powers. Use parameterized queries, constrained schemas, foreign keys, unique constraints and transactions for data integrity. Review backups, encryption configuration, retention and restore permissions. Do not inspect real customer rows unless separately authorized and necessary; use schema/metadata and synthetic data.

For PostgreSQL/Supabase-style RLS, inspect policies per operation (SELECT, INSERT, UPDATE, DELETE), USING and WITH CHECK conditions, table ownership, role inheritance, permissive/restrictive combination, security-definer functions, search_path and views/RPC behavior. RLS enabled without applicable policies is generally deny-by-default for normal roles, but table owners and BYPASSRLS/superuser roles can bypass relevant checks. Review actual caller role, not merely policy text. Do not expose service-role keys to clients. Verify tenant constraints on joins, bulk operations, exports and storage policies too. Check platform-specific version behavior in official docs.

## Verification
Use isolated database with synthetic users/tenants, explicit role contexts and known rows. Compare allowed and denied reads/writes, reassignment, membership revocation and transaction rollback; assert row state and audit evidence. Test migrations on disposable copies with approved backup/recovery plan. Do not disable policies, reset production or run privileged queries against real data for convenience.

## Handoff
Database Engineering and Authentication & Authorization own approved policy implementation. Preserve existing contracts and legitimate cross-tenant administrator flows; use narrowly authorized administrative path rather than broad exemptions.
