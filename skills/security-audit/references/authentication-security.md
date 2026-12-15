# Identity, recovery and federation review

## Review
Identify approved identity provider and exact SDK/runtime. Separate identity assurance, authorization and product entitlements. Prefer established provider mechanisms over custom cryptography. For password systems check supported adaptive hashing, unique salts, safe reset, secure comparison, policy consistent with current guidance and no plaintext logging. Check registration/verification, rate limits, enumeration-resistant responses, MFA/recovery and step-up for high-risk actions. Recovery must not silently bypass MFA or grant higher privileges.

For OAuth/OIDC use provider-supported secure authorization flow with PKCE where appropriate, state and nonce as applicable, exact registered redirect URIs, trusted issuer/audience, token signature and expiry validation. Validate identity mapping with stable issuer/subject; do not merge accounts solely because emails match. Review reauthentication for sensitive account linking, change of email/password and MFA enrollment. Check provider callback errors and logout behavior. Review passkey registration and verification through supported libraries, origin/RP configuration and recovery. Avoid implementing cryptographic primitives yourself.

## Verification
Use sandbox identities and provider-supported test mechanisms only. Verify valid sign-in, expired or invalid challenge rejection, unverified account rules, recovery lifecycle, session rotation, sign-out and account linking without privilege gain. Simulate failure with local stubs or approved sandbox; no credential guessing or real recovery messages. Document provider version and mock limitations.

## Handoff
Authentication & Authorization skill owns implementation design. Do not replace identity provider or change real user access without scoped approval. Separate configuration review from actual sandbox evidence.
