# Versioning and client integration

Inventory all known consumers, routes, SDKs, event schemas and deployed versions. API.md records compatibility policy; DEPLOY.md records rollout and rollback. A semantic version of a code package is not the same as an API version or a provider event schema version.

## Compatibility review
- Breaking candidates: removed/renamed field, required new input, narrowed enum/range, changed nullability/default, status/error semantics, pagination order, authentication/permission, response envelope, side effect or quota. Even additive fields or enum values can break strict consumers; test known clients.
- Choose path/header/media versioning or compatible evolution based on approved contract; do not impose a new scheme on existing APIs. GraphQL often evolves with deprecation and measured usage, not mandatory versioned URLs.
- Support old/new contracts during staged migration when required. Publish migration guidance and approved deprecation dates; do not invent dates. Track actual usage and owners; retire only after explicit approval and supported-client checks. Rollback must account for data migrations and external effects.

## Client state matrix
| Situation | Client | API |
|---|---|---|
| Initial read | loading or cached stale indicator | authorized result with cache semantics |
| Empty | real empty state | valid empty collection |
| Validation failure | field-level message | stable field error code |
| Conflict | refresh/reconcile, avoid overwrite | precondition/conflict response |
| Expired auth | reauth or supported refresh | documented authentication error |
| Rate limited | bounded retry / user feedback | documented limit and Retry-After if applicable |
| Async accepted | pending status | authorized job/status contract |
| Timeout after mutation | uncertain/pending, reconcile | idempotency and status lookup |
| Success | confirmed UI update | actual authorized result |
Avoid stale responses overriding newer selections. Cancel reads where supported; cancellation of a client request does not guarantee server rollback. Optimistic updates must reconcile/rollback with actual server results. Avoid duplicate submits and duplicate effects on server. Preserve frontend-development preferences: original approved UI, Work Sans preferred when undecided, no hover scale/lift/new border, smooth FAQ/navbar/sidebar transitions; do not change visual design as part of an API-only fix.

## Release checks
Validate schema and generated client diff, compile known consumers, run compatibility and actual integration tests, ensure monitoring and safe rollback plan. Mocks are useful but not proof of real connectivity. Do not publish SDKs, push code or deploy without applicable separate approval.
