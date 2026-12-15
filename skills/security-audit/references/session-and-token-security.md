# Session lifecycle and token handling

## Review
Identify session mechanism, token issuer, storage, transport, expiry and revocation. For cookie sessions inspect Secure, HttpOnly where appropriate, SameSite behavior, path/domain scope, CSRF strategy, rotation on login/privilege changes and server-side invalidation. Ensure logout and account security changes have documented effects on existing sessions. Review idle/absolute timeouts and sensitive action reauthentication against project risk and provider capabilities.

For signed tokens use established libraries and approved issuer, audience, allowed algorithm, key management, expiry and relevant claims. Do not accept unverified decoded claims as identity. Review refresh token rotation/reuse handling where supported, replay constraints, key rollover, clock tolerance, token type separation and client/server storage. Minimize lifetime and scopes without unnecessarily breaking user workflows. Revocation semantics vary; document bounded stale access and compensating controls rather than promising instant JWT revocation.

Inspect caches, logs, URLs, analytics and redirects for token leakage. Avoid sharing real tokens in evidence; use synthetic fixtures and redacted labels. Verify session cache and browser state do not expose private content after sign-out or account switch.

## Verification
With authorized sandbox sessions, assert valid use, expired/revoked fixture denial, login rotation, logout, role change and protected request behavior. Test cookie attributes in actual response and CSRF defense with benign state-change fixtures. Use local clock control where supported rather than real production session mutation. Record environment and provider limitations. Do not generate or replay real customer credentials.
