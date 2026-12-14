# Registration, login and verification

## Registration
1. Verify registration mode. Public registration, invitation-only, admin-provisioned and federated first-login have different trust boundaries.
2. Validate input with server/provider schema; normalize identifiers by explicit provider-compatible policy. Never strip meaningful email parts indiscriminately. Enforce durable uniqueness and handle duplicate/racing registration with consistent response.
3. Create minimal identity/profile with server-selected initial state and least privilege. Reject or ignore unauthorized fields such as role, verified, tenant, plan and permissions; test the chosen contract.
4. If verification is required, issue provider-backed or high-entropy challenge bound to identity, destination, purpose and expiry. Store only necessary protected verifier/hash. Use cryptographic randomness and atomic consumption. Bound attempts and resend frequency. Avoid exposing challenge values in logs or analytics.
5. Send actual communications only in approved environment. Use sandbox inbox/emulator in tests. Use a fixed trusted public origin to construct links rather than incoming Host. Avoid third-party content on token landing pages, and strip token from URL once consumed using a safe flow. Prevent link scanner/prefetch from performing sensitive state-changing actions merely on GET.
6. Grant only the documented access after proof and account-state check. Verify sign-in by unverified or suspended user does not expose private data.

## Login
- Validate credentials with approved provider/library; do not retrieve or log passwords. Handle invalid, locked, unverified and suspended outcomes without unnecessary user enumeration. Use generic external messaging and comparable processing behavior where feasible.
- Limit abusive attempts by identifier, source/risk and aggregate load; avoid permanent account lockout triggered by an attacker. Use bounded backoff, risk challenges and monitor false positives. MFA and session creation follow successful primary proof, not vice versa.
- Preserve a validated internal return destination; avoid open redirects. Rotate session on successful auth where supported. Issue account notifications only per approved policy, with no sensitive token exposure.

## Invitations
Invitation records bind workspace, approved role, intended recipient, inviter, expiry and status. Check inviter authority and workspace existence on issue and acceptance; ensure accepter identity matches intended invitation policy. Consume atomically and enforce membership uniqueness, quotas and last-owner invariants. Replayed/revoked/expired invitations fail without adding members. Do not allow client-selected elevated role.

## Verification and OTP checklist
| Control | Verify |
| --- | --- |
| Expiry | Expired challenge rejected server-side |
| Single use | Concurrent and repeated submissions succeed at most once |
| Purpose | Reset token cannot verify email or accept invite |
| Binding | Token for account A cannot verify account B |
| Resend | Old-token behavior matches documented policy; throttled |
| Attempts | Guessing is bounded; no secret in response |
| State | Deleted/suspended users cannot restore access via stale link |
| Delivery | Sandbox sender tested; failed delivery does not mark verified |

Email verification verifies control of mailbox at a moment in time, not a legal identity or second independent factor by itself. Do not promise account verification until provider/database confirms it. Record actual state transitions and tests.
