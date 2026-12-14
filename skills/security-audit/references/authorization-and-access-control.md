# Roles, ownership and entitlement enforcement

## Policy matrix
Identify guest, ordinary user, owner, collaborator, tenant admin, platform admin, worker and provider roles as applicable. For each action/resource/state define allow/deny and conditions. Start from deny unless intentionally public. Verify identity and permission at every trusted operation, not only at page navigation, UI visibility or middleware. Use resource ownership, tenant membership, role and contextual checks from trusted data; never trust caller-supplied tenant, role or premium flags.

Inspect object-level, function-level and field-level authorization, admin routes, indirect calls, lists/search, exports, background jobs, websockets, storage and caches. Central policies should not obscure resource-specific checks. Include user removal, membership transfer, role changes, stale claims and revoked sessions. Separate entitlements from admin permissions; paid status cannot grant unrelated privileges. Use server-derived plan and usage data and atomic enforcement where necessary.

## Verification
Use owned synthetic fixtures A and B under two tenants and least-privileged test identities. Assert expected allow and deny for direct service/API calls and UI journeys; verify no forbidden data, writes or notifications. Check revoked membership using fixture account only. Use approved expected error semantics (401/403/404 as appropriate), not status alone. Include positive cases to avoid breaking legitimate access.

## Evidence
Record exact actor/resource/action/context, expected decision, observed response and state assertion. Stop on unexpected private data. Review service-role and RLS boundaries with [database-and-rls-security.md](database-and-rls-security.md). Do not alter real roles to test access.
