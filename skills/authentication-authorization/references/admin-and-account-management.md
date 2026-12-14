# Administration, account lifecycle and migration

## Admin permissions
Design administrative actions as explicit capabilities, not a single magic flag. Examples: view limited account details, invite users, grant scoped role, suspend account, manage billing, revoke session, transfer workspace, export or delete data. For each action define permitted actor, target scope, fields, recent-auth requirement, approval/audit requirements and prohibited self-actions. Never default to unrestricted impersonation. If support impersonation is approved, use time-bounded explicit scope, clear indicator, reason, audit, step-up and sensitive-action restrictions. Never ask for a user's password.

## Account operations
- Profile edit: allowlisted fields; do not allow role, identity provider subject, verified state or entitlement edits via normal profile endpoint.
- Credential/email changes: reauthenticate, verify destination, enforce uniqueness, notify existing channel as approved; handle sessions and recovery.
- Session management: list minimal device/session info, allow revocation within scope, verify effects and provider limits; never expose session token.
- Suspension/reinstatement: define account and membership states, authorized initiator, reason, effective time and session consequences. Prevent suspended user from regaining access through refresh, invitation or alternate provider.
- Workspace role/ownership: validate actor/target, grant only permitted scopes, protect last-owner/admin invariant under concurrency, record event. No self-escalation.
- Account deletion: require verified user intent and any recent-auth policy; plan provider account, profile, memberships, owned resources, storage, billing, logs, backups and retention obligations. Distinguish soft deletion, irreversible cleanup and legal hold. Do not infer legal requirements; use owner-approved policy and applicable counsel. Live deletion needs separate authorization. Test with synthetic accounts and recovery plan.

## Provider migration
1. Inventory identities, stable internal IDs, providers, account linking, hash/import support, sessions, factors, invites and tenant relations. No plaintext export. Classify data and secure authorized migration artifacts.
2. Propose deterministic mapping with conflict detection, approved reassociation proof and reconciliation. Matching email alone is insufficient. Define how users without supported credentials reauthenticate/recover. Preserve ownership and roles unless explicitly changed.
3. Plan sandbox dry run, batch size, checkpoints, rollback/coexistence, session transition and support communications. Avoid irreversible old-provider deletion until separately approved and validated.
4. Verify counts and integrity without exposing PII, login/recovery/linking, roles, tenant isolation, paid access, audit and stale sessions. Record actual exceptions; do not report full migration if partial.
5. Require distinct production authorization. Monitor failed logins and support issues under approved operational plan. Never rotate production credentials or invalidate live sessions as incidental debugging.

## Incident handoff
When compromised credentials or unauthorized access suspected, preserve sanitized evidence, identify affected scope, stop unsafe operations, propose session/key revocation and recovery, escalate to authorized owner. Do not make live changes without scoped authority. No secrets in changelog, support tickets or test reports.
