# Sessions and token management

## Approved session policy
Document cookie/token types, authority, storage, audiences, session lifetime (idle and absolute where applicable), remember-me behavior, rotation/revocation, concurrent devices, logout, suspension, risk reauthentication and cache boundaries. Do not set universal lifetimes; select according to risk and provider capabilities. Define max acceptable delay between role revocation and enforced denial.

| Mechanism | Required safeguards |
| --- | --- |
| Opaque server session | High-entropy ID, authoritative store, expiration and rotation, no session ID in URLs |
| Browser cookie | HTTPS, Secure, HttpOnly, appropriate SameSite and scope; explicit CSRF controls |
| Access JWT | Verify signature, allowlisted algorithm, trusted keys, issuer, audience, expiry, token purpose |
| Refresh credential | Protected storage, bounded lifetime, provider-supported rotation/reuse handling |
| ID token | Verified identity assertion for intended client; not general API authorization |
| Native credentials | Approved secure platform storage and redirect handling |

Use cookie host/path isolation appropriate to app topology. Prefer narrow host-only scope, and `__Host-` prefix when its constraints fit. Cross-site cookies require Secure and careful CSRF/origin policy. SameSite is defense-in-depth, not universal CSRF replacement. Cookie authentication requires CSRF defense for state changes, including appropriate origin checks and/or framework token. CORS is not authorization. Never make state changes via ordinary GET.

## Session transitions
- Pre-auth: no privileged identity. Rotate session ID after successful login or privilege/assurance change where supported; prevent fixation.
- Active: verify session on trusted boundary each protected operation. Apply account status, tenant membership and current authorization policy independently. Do not rely on a cached frontend token.
- Refresh: use documented provider flow; coordinate simultaneous refreshes and handle stale/reused/invalid refresh credentials safely. No unbounded retry loops. Refresh failure clears or denies private state rather than silently falling back to anonymous data mixed with prior user data.
- Logout: invalidate applicable session/refresh credential and clear cookie, client store, subscriptions and cached private data. Logout-all requires documented identity-wide revocation; never overpromise immediate JWT invalidation without server-side mechanism.
- Suspended/revoked: sensitive operations check current authoritative state or an approved bounded-staleness mechanism. Verify provider revocation limitations. Short access-token lifetimes, session versions or introspection may be appropriate if approved. Do not invent a provider feature.

## Browser, SSR and caching
Follow supported SDK for React/Next.js or chosen framework; verify installed versions and server versus client boundaries. Never send private provider secrets to public bundles. Prefer less browser credential exposure when possible; JS-managed credentials remain vulnerable to XSS. Do not use localStorage by default for custom long-lived tokens. Managed SDK persistence may differ; evaluate documented risk, CSP and XSS prevention rather than overriding SDK blindly.

Authenticated responses must not enter shared public caches or static pages with private data. Scope cache entries by verified user/tenant/permission context where caching is approved; invalidate on identity or membership change. Preserve private-page no-flash behavior during SSR hydration and session loading. Test browser back button, multiple tabs, refresh, account switching and service outage.

## Operational evidence
Record actual token-validation library/configuration and key rotation policy; no key/token values. Validate wrong token types, tampered tokens, wrong issuer/audience, expiry, key rotation failure, logout, revoked role, refresh races, CSRF and cache isolation in sandbox. Treat verification failures as deny, not as a reason to skip checks.
