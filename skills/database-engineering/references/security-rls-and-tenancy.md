# Data security, RLS and multi-tenant isolation

Build an actor × operation × resource matrix for anonymous, member, owner, admin, service, migration and backup roles where relevant. Define tenant derivation from verified identity and membership, and object ownership. Deny by default for protected data, apply least privilege, separate admin/migration from runtime, and restrict network/TLS and secrets. Data minimization, masking, audit, retention, encryption and export policies must be approved; no raw sensitive logs or sample production records.

## PostgreSQL / Supabase RLS
RLS is engine-specific. Combine grants and policies, verify `USING` for visible rows and `WITH CHECK` for proposed rows, including UPDATE ownership transfer. Test each operation with actual non-bypass roles; table owners normally bypass RLS unless forced, and superusers/BYPASSRLS roles bypass it. RLS does not cover every operation (e.g. TRUNCATE); do not grant unnecessary privileges. Policy composition and views/functions may change effective access; inspect owner context and SECURITY DEFINER search path, execution grants and intended role. Use supported security-invoker views where appropriate and verify version. Do not assume enabling RLS alone makes the API safe.

In Supabase, identify anon/authenticated versus service privileges. Privileged service credentials are server-only and require server-side authorization. Check membership from approved trusted identity context; never rely on caller-supplied workspace ID without verifying membership. Test SELECT, INSERT, UPDATE, DELETE, RPC, views, realtime and storage where relevant. Do not add permissive `true` policies to fix errors. Auth ownership must not be editable to another tenant without an explicitly approved transfer operation. Review privileged definer functions for safe search path and explicit grants; don't create broad public execute permissions.

## Other engines
MySQL and SQLite do not provide the same general PostgreSQL policy model: enforce verified ownership at supported DB/application boundaries, parameterize predicates, restrict direct access and use scoped relations. MongoDB roles/schema validators do not automatically enforce application tenant ownership; include trusted scope in queries/aggregates and secure write paths. Firestore and Realtime Database use distinct client rules; server credentials require IAM and trusted service checks. Do not translate SQL policies verbatim.

## Verification matrix (synthetic)
| Actor | Own record | Other tenant record | Privileged field mutation |
| --- | --- | --- | --- |
| Authorized member | Approved operations only | Denied | Denied unless explicitly authorized |
| Anonymous | Public scope only | Denied | Denied |
| Admin/service | Precisely approved scope | Only where authorized | Only authorized operation, audited |

Exercise guessed IDs, joins, child inserts referencing another tenant, list/count/search, exports, bulk update, old sessions, ownership changes and direct DB access where permitted. Verify no private rows or sensitive error details leak. Test secret scanning of changes and browser bundles if relevant. A passing administrator query is not evidence of policy correctness. Record actual actor identity class, environment and results, not secrets or data. Never weaken authorization to make a test pass.
