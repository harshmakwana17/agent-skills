# Backend and API refactoring

Use approved backend/API architecture and contracts. Separate transport, business policy, persistence and external integrations only where this improves testability or ownership. Avoid framework migration, generic middleware for everything or one giant shared service.

## Contract inventory
Record method/path, query and body schema, authentication, authorization, tenant context, headers, status, error shape, serialization, pagination/order, rate limits, cache behavior, idempotency, audit events, transaction scope and side effects. Include public clients, workers, scheduled jobs and webhooks, not only frontend callers.

## Safe restructuring
- Keep middleware and validation ordering. Preserve authn/authz checks on every protected execution path, including direct handler/service use and server actions. Pass explicit trusted actor/tenant context; never infer ownership from client input.
- Extract repeated policy only when rules and trust boundaries match. Do not use a shared helper that silently makes resource checks optional. Preserve field-level authorization and allowlists.
- Keep error semantics, HTTP mapping, retries, timeout/cancellation, exception propagation and redacted logging. Avoid swallowing errors or returning success on failure.
- Preserve async execution order, external calls, transaction boundaries, side-effect count, deduplication keys and queue behavior. Payment and webhook handling require signed event verification and idempotency; do not replay real charges to verify a refactor.
- Provider adapters may simplify repeated calls, but preserve provider-specific behavior and versioned contracts. Do not change provider, activate paid services or alter live configuration without separate approval.
- Keep backward compatibility with consumers of existing endpoints and public exports. If a contract change is required, propose explicit versioning/compatibility plan separately.

## Verify
Use authorized local/sandbox fixtures and contract assertions for valid/invalid inputs, missing/expired credentials, cross-tenant and role denial, rate limiting, not found, failure, retry, timeout, duplicate events, concurrency and successful behavior. Compare status, headers, response body, persisted changes, emitted events and side-effect counts. Never rely only on UI access tests or successful builds. Redact credentials, PII and payment details from evidence.
