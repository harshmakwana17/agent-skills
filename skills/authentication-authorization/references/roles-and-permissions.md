# Roles, permissions and policy enforcement

## Model and ownership
Choose RBAC for role bundles, ABAC for context attributes, or relationship/resource-based policies when ownership and membership matter. Combine only as required; do not introduce a generic policy engine without justification. Document roles and grants independently of subscription. All unlisted actions deny by default.

Illustrative matrix, not automatic defaults:
| Action | Guest | Member (own resource) | Workspace admin | System admin |
| --- | --- | --- | --- | --- |
| View public page | Allow | Allow | Allow | Allow |
| Read private project | Deny | If authorized relation | If in granted workspace scope | Only explicit authorized scope |
| Edit project | Deny | If grant and state permit | If workspace grant | Only explicit grant |
| Invite member | Deny | Deny unless delegated | If scoped invite permission | Not implicit |
| Change global user role | Deny | Deny | Deny | Explicit elevated permission + step-up |

Add row for each protected operation, affected resource, allowed fields, ownership relation, tenant state, assurance and entitlement condition. Use explicit server-owned role bindings, not arbitrary JWT user metadata or browser state. Do not treat admin as universal bypass.

## Enforcement pattern (conceptual)
```text
principal = verifyIdentity(request)
resource = loadScopedResource(principal, validatedTenant, resourceId)
policyDecision = check(principal, action, resource, currentMembership, assurance)
if policyDecision is not ALLOW: deny using approved contract
validate allowed input fields and business state
perform scoped operation, rechecking sensitive invariants transactionally
serialize allowed response fields; write sanitized audit record when required
```
This is pseudocode; adapt to actual framework and database. Centralize reusable policy functions, but enforce at every trusted operation boundary. Middleware/route guards are helpful for early rejection and UI, not a substitute for authorization in server actions, handlers, workers and DB access.

## Access-control checklist
- Verify object-level and property-level access independently. Filter list, counts, search, bulk operations and exports before returning results; avoid post-fetch leakage or existence hints.
- Validate write fields against allowlist; prevent mass assignment of role, owner, tenant, plan or protected state. Treat resource IDs as untrusted.
- For privileged changes check actor and target scopes, self-modification restrictions, last-owner/admin invariant, current state and concurrent updates.
- Apply authorization to files, signed URL issuance, realtime channels, websocket messages and job delegation; recheck when membership changes as required. Avoid relying on difficult-to-guess IDs.
- Keep audit events useful without sensitive payloads: actor, tenant, target, action, decision, timestamp and correlation ID. Avoid raw tokens or secrets. Protect logs from unauthorized readers and modification.

## Verification
Build positive and negative fixtures for each role and resource relation. Exercise direct calls with UI removed, alternate HTTP methods, field tampering, user A vs B, workspace A vs B, expired session, suspended user, role downgrade and concurrent membership change. Verify actual database mutations and no unintended disclosure, not just response status. Do not weaken policy to make failing tests pass.
