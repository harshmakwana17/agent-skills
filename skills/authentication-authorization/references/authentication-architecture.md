# Authentication architecture and trust boundaries

## Separate sources of truth
| Concern | Authority | Never trust |
| --- | --- | --- |
| Identity | Verified provider assertion or server session | Client user ID, decoded token alone |
| Application account | Internal immutable user record | Email as permanent identity |
| Membership | Authoritative membership relation | Tenant ID in URL alone |
| Permission | Server policy for actor/action/resource/context | Hidden UI or role supplied by client |
| Entitlement | Verified billing state and plan rules | Checkout redirect or profile flag |
| Assurance | Verified factor/session state | Browser checkbox or user-submitted MFA status |

Model user, external identity (issuer + subject unique), session/device as required, factor metadata, verification/recovery challenge, workspace, membership, invitation, role binding, entitlement and audit event. Managed providers may own several of these; do not duplicate credentials. Reference provider ID and immutable internal ID; never use mutable email as foreign key. Minimize stored PII; separate public profile fields from private account data. Define referential constraints and retention.

## Example account states (adapt to requirements)
| State | Allowed actions | Transition |
| --- | --- | --- |
| Pending verification | Verify, resend, recover where allowed | Verified proof → active |
| Active | Operations allowed by permissions and assurance | Authorized suspension or deletion |
| Suspended | Explicitly allowed recovery/support only | Authorized reinstatement |
| Deletion pending | Restricted according to retention policy | Authorized final cleanup |
| Deleted | No normal access | No automatic recreation of old identity |

Do not combine account state, workspace membership status and subscription status into one role. Define whether active sessions are revoked or denied on every request when account state changes. Enforce transitions at trusted server boundary and inside transactions as needed.

## Session topology options
- Same-origin web/BFF: browser holds a narrow secure session cookie; server stores or accesses provider tokens. Suitable when server runtime and origin support it. Plan CSRF defenses, session store, rotation and availability.
- Managed client SDK: client follows provider-supported session lifecycle; API verifies appropriate token with trusted server library. Treat browser credentials as exposed to XSS risk; do not independently invent storage/refresh wrappers.
- Mobile/native: use platform credential storage and supported authorization flow with redirect handling. Browser cookies may not be applicable.
- Service-to-service: use approved workload identity or narrow client credentials; do not reuse user refresh tokens or pretend a service principal is an administrator. Carry and validate user delegation when needed.

Select only approved architecture. Define each token type, issuer, audience, key discovery, lifetime, rotation, storage, revocation and failure policy. Map every public/private route, server operation, realtime subscription and storage operation to an enforcement point. Use current framework/server-runtime primitives rather than unverified copy-paste code.

## Contract-first operation design
For each action record route/method or resolver, input schema, required identity/assurance, resource lookup, trusted tenant context, field permissions, business invariants, output allowlist, failure status, audit event and tests. Separate 401 from 403 where appropriate; use consistent 404 concealment if approved. Do not include user secrets in response. For session lookup error, deny access to protected data; distinguish outage from unauthenticated state in UX. Do not cache personalized responses across accounts.

## Implementation gates
Approve schema, providers, threat boundaries, identity migration, access matrix and tests before code. Develop a vertical slice (identity → authorization → resource operation → frontend state → test), then expand. Avoid forcing microservices. Do not grant a privileged fallback when auth dependency is down. Record failure, not-run evidence and recovery plan.
