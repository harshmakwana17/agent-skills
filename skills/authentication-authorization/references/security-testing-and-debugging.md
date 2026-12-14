# Security testing, debugging and handoff

## Test preparation
Use approved local or sandbox environments and synthetic accounts. Confirm identity provider configuration and actual test runtime versions; never use live customer credentials or attack external services. Prefer provider emulators/test tenants and real integration tests over mocks alone. Prepare independent user A/B, two workspaces, guest, scoped admin, suspended/unverified user, free/pro entitlements, expired/revoked sessions and MFA factors only where required. Keep test secret provisioning outside docs and repository.

## Verification layers
| Layer | Evidence |
| --- | --- |
| Unit | Policy decision, state machine, validation and quota logic |
| Integration | Actual identity/session adapter, database constraints and access checks |
| Provider | Sandbox OAuth callbacks, MFA, reset/verification, email delivery |
| API | Direct unauthorized and authorized requests; field and object-level checks |
| Database/storage | Nonprivileged policy tests plus privileged-server path authorization |
| Browser E2E | Login, recovery, redirects, hydration, logout, focus, cache isolation |
| Concurrency | Double redemption, linking, last owner, quota and refresh races |
| Regression | Existing user/account/role/plan behavior preserved |

Run applicable cases from evaluation.md; mark not applicable only with documented reason. Report test commands, versions, environment, actual expected/observed result, sanitized evidence and status. A skipped test is not a pass. Security scan output alone is not proof of policy correctness. Do not claim certification or penetration-test coverage from this skill.

## Debugging decision tree
1. Reproduce with authorized minimal synthetic account; note request correlation, expected state and actual status. Redact credentials and private content.
2. Verify environment, callback origin, installed versions, clock, provider health and account state. Distinguish provider outage, invalid proof and app logic.
3. Inspect token/session validation outcome without exposing token. Verify correct issuer/audience/type, key trust, cookie scope/flags, CSRF, refresh and revocation policy.
4. If identity valid but access denied, inspect server-resolved tenant, membership, resource relation, action/field policy, entitlement and assurance. Review RLS/rules with correct roles; never disable them to test production access.
5. Inspect client caching/SSR, loading state, redirect loop and error mapping. Verify backend before changing UI. Check stale claims and concurrency. Identify cause with evidence, then propose smallest approved fix.
6. For material policy change update docs and obtain approval; implement, reproduce original failure, run adjacent positive/negative cases and regression. Do not reset production database, grant admin, disable MFA, bypass signature verification or open CORS as a workaround.

## Handoff
Maintain approved docs, migration/rollback notes, provider environment names and setup steps, permission matrix, known limitations, operational alerts, recovery procedures and actual evidence. Track unrun checks as blockers where required. Review outgoing diff and secrets; separate commit/push/merge/deploy approvals. No live provider mutations from this verification procedure.
