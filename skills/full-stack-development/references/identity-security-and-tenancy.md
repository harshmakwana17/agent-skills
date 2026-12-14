# Identity, security and tenant isolation

Use Backend Development and installed auth/security specialists when relevant. Document trust boundaries and threat model before implementation. OWASP ASVS is a verification reference, not an automatic certification.

## Access matrix
For each actor and resource record actions, object scope, field scope, tenancy, public/private status and enforcement points. Enforce deny-by-default on the server for every path: endpoints, server actions, jobs, object storage, realtime subscriptions and cache. Tenant selection from the client is an untrusted request; verify membership and role from authoritative identity. Do not depend on hidden buttons or route guards alone. Where database row policies are used, test both privileged and ordinary access paths.

## Session and input safety
Use supported authentication libraries/providers and approved session model. Verify token signature, issuer, audience, expiry and applicable revocation; use secure cookie settings and CSRF protection appropriate to cookie auth. CORS is not authorization. Use supported password hashing for locally managed passwords and avoid custom crypto. Separate browser/server secrets; env docs and .env.example only contain variable names or inert placeholders. Validate allowed fields, types, limits, file sizes and content; use safe parameterized queries and output encoding. Avoid mass assignment, SSRF, injection and private data in errors/logs.

## Cross-layer tests
- Two independent users and two tenants: test own, foreign and nonexistent objects with direct API calls, altered IDs and field updates.
- Test non-admin against admin endpoints and revoked role/session with stale UI.
- Ensure server response DTOs omit passwords, private fields and provider secrets; inspect client bundles/serialized output where relevant.
- Validate private cache invalidation after logout, account switching, role updates and shared CDN behavior.
- Test authorization for signed file URLs, background tasks and realtime subscriptions; enforce lifetime and scope.
- Test applicable rate limits, CSRF, malicious inputs and resource exhaustion safely in isolated authorized environment.

Record security findings, severity, reproduction, affected requirement and residual risk. Do not run destructive or intrusive tests against production without specific authorization. A passed scan alone does not establish security.
