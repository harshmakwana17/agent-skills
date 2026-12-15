# Database documentation

Read schema, migrations, ORM models, constraints, policies, indexes and approved architecture. Record engine/version when known; table/collection names, columns, types, nullability, defaults, keys, cardinality, uniqueness, retention and ownership. Document RLS and tenant isolation from actual policies; an ORM relation alone does not prove database enforcement. Separate schema state from expected migration state.

Describe sensitive data categories at a high level without real records or credentials. Include sample data that is synthetic and clearly labeled. Record transaction boundaries, critical invariants, migration ordering and compatibility. Document backup schedule, restore procedure and retention only when evidenced; distinguish backup existence from a successful restore drill. Do not query production data or execute migrations, resets or restores without separate approval.

Compare ERD, schema and migration history; flag unresolved drift. Document rollback limitations and forward repair for irreversible migration. Deliver schema inventory, links to canonical migrations, constraints and verified status. Acceptance: maintainers understand relations and data boundaries without exposing customer data or claiming untested recovery.
