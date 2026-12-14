# API and backend testing

Use actual approved API contract/version, route inventory, auth schemes, role/resource ownership and environment. Inspect destination before sending requests. Validate response status, headers, schema, values, business rules and persisted side effects. Cover normal success, missing/malformed fields, boundary values, unsupported content type, pagination/filter/sort, not-found, unauthenticated and forbidden, CORS/preflight when applicable, rate-limit and failure behavior. Use only authorized benign negative cases; intrusive scanning/fuzzing needs separate scope. Do not test live state changes by default.

| Case | Expected verification |
| --- | --- |
| Valid create | Contract status/schema, one owned record, correct durable fields |
| Invalid create | Validation response and no write |
| Unauthorized update | Denial under normal user identity, no record change |
| Duplicate operation | Documented idempotency semantics; no double side effects |
| Timeout after possible commit | Reconcile result using approved status/read path; do not blindly retry |
| Concurrent update | Contract-defined conflict/serialization behavior; no lost data |
| Provider failure | Mapped error, bounded retry and correct eventual state |

Use synthetic fixtures, redacted headers and test identity, local service/approved sandbox. Verify authorization server-side, not just UI hiding. Check error bodies avoid exposing secrets, internal stack or cross-tenant existence contrary to contract. Test content negotiation and serialization (timestamps, currency, nullable values) and schema version compatibility. Postman/Newman scripts/environment files can contain secrets or writes; inspect before running. Record method, redacted path/params, correlation ID, expected/actual status/schema, side effects and artifact. Treat mock tests as simulated. No credential or permission weakening to pass tests.
