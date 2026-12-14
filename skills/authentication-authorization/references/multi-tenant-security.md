# Multi-tenant security

## Model
Use an explicit tenant/workspace/organization identifier and membership relation with immutable internal user identity. Define owner, administrator, member, invitation, suspended membership and service access rules. Tenant selection in a route, header or browser is a hint, not proof of membership. Resolve authorized tenant and scope every operation to it. Distinguish global support/admin from tenant admin. Never grant access to all tenants merely because an SDK is privileged.

## Database and storage
- Coordinate Database Engineering: use foreign keys, unique constraints and scoped identifiers as supported by engine. Ensure related records cannot cross tenants unintentionally; composite constraints may be useful. Scope reads, writes, joins, aggregates and batch operations. Preserve invariant during transactions and membership changes.
- Supabase/PostgreSQL: verify grants, RLS enabled on exposed relations, appropriate role and operation policies including USING/WITH CHECK for relevant reads/writes, views/functions ownership and privileged execution. Test actual nonprivileged identity and anonymous access. Service-role or secret credentials can bypass RLS: keep server-only and enforce application policy for privileged operations. Do not authorize from user-editable metadata. JWT claims may be stale; document revocation/refresh behavior. Do not indiscriminately disable RLS, grant public access or use service role to hide policy defects.
- Firebase: client SDK requests follow applicable Security Rules; privileged Admin/server SDK access follows IAM and trusted server authorization instead. Rules are not a generic post-query filter; verify supported query shape. Test with emulator and real SDK role paths; check Firestore/Realtime Database/Storage rules separately as applicable. Do not ship open development rules.
- Object storage: enforce tenant/resource authorization before upload, read, delete and signed URL issuance. Validate object path server-side; short lifetime and narrow capability for signed URLs. Revocation behavior depends on storage provider. Prevent public bucket fallbacks and cross-tenant object references.

## Workspace lifecycle
Invitation role and tenant set by authorized inviter, validated at issue and redemption. Accept atomically and enforce uniqueness. Workspace switching must update authorized server context and clear stale private client caches. Ownership transfer requires recent proof, verified target membership, explicit approval policy and durable last-owner invariants. Removing member or suspending account invalidates access within documented bounds; realtime channels and background jobs must stop or reauthorize. Tenant deletion needs retention/export/restore plan and separate live authorization.

## Isolation verification matrix
| Surface | Required negative test |
| --- | --- |
| Direct resource API | A cannot read/update/delete B's resource |
| List/search/count/export | No B rows, metadata or counts in A result |
| Child relation | A cannot attach B's child or parent |
| Storage | A cannot issue B signed URL or upload into B namespace |
| Realtime | A cannot subscribe/publish to B's channel |
| Cache/SSR | B cannot see A's cached content |
| Jobs | User-delegated job cannot act after authorization revoked unless approved policy permits |
| Privileged SDK | Server operation enforces tenant grant even if database rules bypassed |

Use at least two independent users in two tenants, a multi-tenant member if applicable, and a scoped administrator. Capture actual no-side-effect evidence. Avoid testing with only service/admin credentials, which can mask missing rules.
