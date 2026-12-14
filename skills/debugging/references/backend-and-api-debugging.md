# Backend and API debugging

Trace a sanitized request ID from ingress to response and durable effects. Identify exact environment, version, method/path, role, input shape, middleware, validation, business rule, data access and downstream provider. Compare expected contract with actual status, content type and response. Inspect first failing boundary, not only the last exception. Never infer success from a 200 alone.

## Common failure isolation
- 400/422: compare schema, serialization and validated inputs. Fix contract mismatch, not validation removal.
- 401/403: distinguish missing/expired identity from permission denial; inspect authorized policy path. No bypass.
- 404: distinguish routing, resource absence and deliberate authorization concealment.
- 409: identify state or unique constraint conflict; preserve invariants.
- 429/5xx/timeout: inspect limits, latency, dependencies, connection pool, retry amplification and uncertain outcomes. Bound retries; reconcile non-idempotent operations before retrying.
- CORS/CSRF: inspect origin, preflight, credentials and server policy. Do not broadly allow all origins or disable CSRF.

## Reliability and concurrency
Compare single and controlled concurrent synthetic requests. Check cancellation, race windows, idempotency records, transaction scope, queue acknowledgments, worker retries, stale caches, clock assumptions and error mapping. Preserve safe observability; redact request/response bodies and headers. Avoid debug logging that changes timing or leaks data. If correlation IDs missing, propose temporary scoped instrumentation with approval.

## Verification
Test expected, invalid, denied, duplicate, timeout, partial failure and recovery paths; verify database effects and downstream state. Use contract tests and approved sandbox integration tests. Keep current API consumers compatible; if contract changes are required, obtain revised approval. No live replay, load tests or paid calls without explicit scope.
