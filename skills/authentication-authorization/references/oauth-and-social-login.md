# OAuth, OpenID Connect and social login

## Provider setup and flow
Verify the exact provider SDK and environment. Google, GitHub, Microsoft and Apple are possible login methods, not mandatory choices. OAuth delegates authorization; OIDC adds an identity layer. For OAuth-only providers obtain the account identity via the supported trusted provider API. Do not treat arbitrary access tokens as identity assertions.

Use Authorization Code with PKCE (S256) for supported interactive clients. Avoid implicit and resource-owner password grants. Register exact callback URLs for each approved environment, separate credentials and minimal scopes. No wildcard or unvalidated post-login URLs. Use SDK transaction correlation/state, nonce for OIDC where applicable, single-use callback binding and strict issuer validation. Do not create live apps or change scopes without permission. Confidential client secrets remain server-side; public clients cannot protect embedded secrets.

### Callback checklist
1. Validate expected transaction, intended provider and callback parameters; reject unsolicited or replayed callback.
2. Exchange code using approved SDK, registered redirect and PKCE verifier; ensure correct client type. Never log code, verifier or tokens.
3. For OIDC verify signature, algorithm, issuer, audience/authorized party where applicable, expiry, nonce and other provider-required claims using trusted discovery and keys. Do not accept caller-supplied key URL or issuer. For OAuth-only login use approved identity endpoint and validate provider-specific account identifier.
4. Map identity by issuer/provider + stable subject. Do not infer equivalence from a matching email, display name or unverified profile.
5. Enforce account and tenant state, MFA/assurance and linking policy; create/rotate application session as appropriate. Redirect only to approved internal destination.
6. Handle denied consent, invalid state, provider outages, duplicate callbacks and missing claims without disclosing sensitive details or granting partial access.

## Account linking and unlinking
- Require existing authenticated account and recent reauthentication/step-up before adding a provider; require proof of new identity in a bound transaction.
- Enforce unique external identity relation; if identity already belongs to another user, do not merge or transfer automatically. Provide approved recovery path. Matching email—even verified—does not alone authorize linking under the default policy.
- Avoid unlinking last usable credential/recovery route. Revoke provider access where supported and authorized; distinguish local unlink from provider revocation. Notify owner and audit changes without recording token data.
- Store minimal scopes and provider metadata, protect access/refresh credentials if retained for approved integration. Login alone rarely requires ongoing API access. Handle provider revocation and expired consent; do not reauthorize silently.

## Verification
Test success, denial, missing/expired code, state/nonce mismatch, replay, wrong issuer/audience, unsafe redirect, missing email, duplicate subject, existing-email collision and link/unlink races using approved sandbox accounts. Do not interact with real third-party accounts without authorization. Consult RFC 9700 and current provider/library instructions, not outdated OAuth snippets.
