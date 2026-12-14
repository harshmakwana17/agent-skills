# REST and HTTP semantics

Use RFC 9110 and existing approved conventions. See [sources](sources.md). A REST-like interface is not required for every task. Define resource URLs and stable identifiers; avoid exposing database internals or guessing resource ownership.

| Method | Expected semantic property | Design check |
|---|---|---|
| GET / HEAD | Safe and idempotent intended behavior | No requested mutations; HEAD no response body |
| POST | Not inherently idempotent | Create/command semantics; define retry contract |
| PUT | Idempotent intended effect | Full replacement semantics or clearly documented representation |
| PATCH | Not inherently idempotent | Define patch format, allowed fields and concurrency |
| DELETE | Idempotent intended effect | Document repeated delete and retention behavior |
Safe methods may have incidental logging; they must not request business mutations. Idempotency is not identical response status on repeats.

## Status and response design
- 200 successful representation; 201 creation with resource identifier/Location where applicable; 202 accepted for processing, not completion; 204 no body.
- 400 malformed/invalid request per contract; 401 authentication needed with appropriate challenge; 403 forbidden; 404 missing or intentionally concealed resource; 405 unsupported method with Allow; 409 state conflict; 412 failed precondition; 413 payload too large; 415 unsupported content type; 422 syntactically valid but unprocessable content when chosen; 429 throttled; 503 temporarily unavailable. Document exact cases consistently rather than imposing one status convention on existing clients.
- Use RFC 9457 Problem Details when compatible; `type`, `title`, `status`, safe `detail`, `instance` and documented extensions. HTTP status is authoritative. Never reveal database errors, tokens, filesystem paths or stack traces.
- Respect content negotiation and charset/encoding constraints. Return expected media types. Do not include secrets in URL paths or query parameters. Validate redirect targets.

## Caching and optimistic concurrency
Use `ETag`/`If-None-Match` for cache revalidation where appropriate; 304 has no body. For concurrent edits require `If-Match` with strong validator or explicit version check; atomically compare version and update. Return documented conflict/precondition response when stale. Prevent shared cache from mixing tenant/private data; use `Cache-Control: private` or `no-store` as required and correct `Vary` semantics. An ETag is not a permission mechanism. Set invalidation and cache-key policy with service/database owners.

## Illustrative endpoint (not implemented)
`POST /v1/projects`: authenticated workspace member with create permission; body `name` and optional description, bounded lengths. Server derives tenant from verified membership; plan limits enforced atomically. Return 201 with approved public fields and Location; 401/403/409/422/429 as documented. Optional idempotency key requires durable scoped claim. `GET /v1/projects/{id}` requires object access every time. Never allow a user to set `owner_id`, `role` or billing entitlement through mass assignment.
