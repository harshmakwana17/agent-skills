# API authentication and security

Use approved identity provider/library; coordinate with backend and identity skills. Authentication verifies identity; authorization decides whether an actor may perform a particular action on a resource/field. Enforce both at server-side trust boundary. Follow OWASP API Security Top 10 and applicable ASVS controls; a checklist is not a certification.

| OWASP API risk | Required defensive review |
|---|---|
| API1 Broken Object Level Authorization | Verify ownership/membership for every requested object, including nested and batch IDs |
| API2 Broken Authentication | Verify token/session lifecycle, expiry, revocation, credentials handling |
| API3 Broken Object Property Level Authorization | Explicit input/output field permissions; no mass assignment or excessive exposure |
| API4 Unrestricted Resource Consumption | Limit size, pagination, complexity, concurrency and provider spend |
| API5 Broken Function Level Authorization | Check admin/service actions server-side, not just hidden UI |
| API6 Unrestricted Access to Sensitive Business Flows | Enforce business invariants, quotas and abuse controls |
| API7 Server Side Request Forgery | Approved destinations, address validation, redirect control, egress limits |
| API8 Security Misconfiguration | TLS, safe headers, CORS, debug off, least privilege and config checks |
| API9 Improper Inventory Management | Track deployed versions, endpoints, ownership, old routes and docs |
| API10 Unsafe Consumption of APIs | Validate provider data, bound calls, authenticate callbacks and distrust external content |

## Credentials and browser security
Use RFC 9700 guidance for OAuth security; distinguish OAuth authorization from OIDC authentication. Prefer provider-supported authorization code with PKCE where appropriate; validate redirect URI, state and OIDC nonce according to flow. Do not introduce implicit/password grants for new integrations. Validate JWT signature and allowed algorithms, issuer, audience, expiry/not-before and key rotation. Do not accept attacker-selected key URLs; use trusted issuer configuration. Scope service credentials narrowly, rotate and revoke. Session cookies require suitable Secure, HttpOnly, SameSite and CSRF defenses based on usage. Credentialed CORS must use explicit approved origins, not wildcard; never use CORS as access control. Protect management/documentation routes and disable unintended debug exposure. API keys must not be embedded in client code if secret.

## Resource authorization matrix
List actor/role, tenant, resource, operation, field-level visibility, allowed condition and negative cases. Check cross-user reads and writes, admin-only endpoints, exported files, nested relationships, cache keys and job/status endpoints. Derive tenant from authenticated membership; reject client attempts to alter ownership. Coordinate database RLS when supported; service credentials may bypass policies, so app authorization remains critical. Avoid exposing private record existence through inconsistent errors.

## SSRF and external trust
Where server fetches caller-controlled URLs, prefer allowlisted providers; restrict scheme/host/port, reject private/link-local/loopback and metadata destinations unless explicitly authorized, validate DNS resolution and redirects, prevent rebinding with supported egress controls, bound response size and timeout, avoid forwarding internal credentials. Treat returned payloads as untrusted; parse against schema. Do not test live targets without permission.

## Evidence
Use isolated fixtures with multiple roles and tenants; test expired/malformed tokens, cross-tenant objects, mass assignment, denied admin actions, abuse limits, CSRF/CORS where applicable and secret redaction. Do not log tokens, private bodies or raw authorization headers. Never bypass controls to make tests pass.
