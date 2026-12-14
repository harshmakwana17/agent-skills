# API contracts and resource boundaries

## Review
Inventory HTTP, GraphQL, RPC, websocket and background endpoints including deprecated versions, internal/admin routes, batch methods and generated endpoints. Map public versus authenticated routes and role/action/object/field permissions. Verify server-side authorization per operation and resource, including nested objects, filters, exports, lists, search, subscriptions and writes. Use allowlisted request and response schemas to avoid mass assignment and excessive disclosure.

Validate identity at the trusted entry point; propagate verified claims safely across services. Review CORS exact origin policy, credential use, CSRF where applicable, TLS, request size, pagination, query complexity, timeouts, per-actor and tenant quotas, idempotency, audit records and safe errors. Rate limiting complements authorization; apply cost-sensitive constraints to email, AI, exports and payment operations. Inventory provider endpoints and treat their data as untrusted.

## Outbound requests
Prefer approved fixed destinations; if user-provided URLs are essential, validate scheme/host/port, resolve against disallowed address ranges, constrain redirects and enforce network egress boundaries including DNS changes. Use time and response-size budgets. Never fetch unapproved internal metadata or private networks to demonstrate a risk.

## Verification
With two synthetic users and known fixture IDs, assert permitted operations succeed and forbidden operations deny without data or state changes. Include unauthenticated, expired session, role mismatch, tenant mismatch, invalid fields and excessive size within agreed budget. Test response fields and cache isolation. Use local stubs to assert outbound allowlist and timeouts. Document contract/version, request ID and redacted output; no target enumeration or bypass hunting beyond approved fixtures.
