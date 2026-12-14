# Contracts and data flow

## Source of truth and schemas
Define a canonical machine-readable contract when appropriate (OpenAPI for HTTP, a GraphQL schema for GraphQL, an explicit event/RPC schema otherwise) and link from API.md. Choose a version supported by the project's generators and clients, not automatically latest. Use runtime schema validation at the server and at unreliable client/provider boundaries; compile-time types do not validate input. Share safe DTO definitions only; never export persistence objects, credential fields or server config into browser code.

Document methods/routes, auth, tenant and resource scope, input allowed fields/limits, response shape, status/error semantics, pagination ordering and consistency, compatibility policy, timeout, idempotency and side effects. Validate generated client drift with existing tooling if present; do not generate a second client library without justification.

## UI-to-data state
| Condition | Client | Server/data |
|---|---|---|
| Initial load | loading/empty distinction | authorize and return scoped data |
| Submit | pending, prevent accidental duplicate | validate, authorize, enforce invariants |
| Invalid | field-level feedback and preserved input | consistent safe errors |
| Denied | show appropriate state, no private cache | deny without leaking protected information |
| Unknown timeout | pending/unknown, reconcile | idempotency lookup or status query |
| Success | update confirmed result and invalidate scoped cache | committed result and durable side-effect status |
| Conflict | explain and reload/merge per policy | conditional update/version or constraint |

Use abort signals or request sequence guards for stale reads; an aborted client does not prove a server write was canceled. Optimistic UI needs reversible state and reconciliation; never optimistic-grant paid or privileged access. Scope cache keys to identity/tenant/resource and relevant filters; clear sensitive state on logout/identity change. In SSR/SSG never prerender or publicly cache personalized secrets.

## Transactions and external effects
Keep critical writes atomic. Use appropriate constraints, isolation, locking or atomic conditional updates for concurrency. Avoid long provider requests inside DB transactions; use durable side-effect records/outbox where justified. Deduplicate using scoped operation keys and payload consistency. For uncertain writes reconcile before retry; retries must be bounded and safe. Event consumers need stable identity, authorization, replay/deduplication, ordering policy and recovery; no assumed exactly-once guarantees.

## Compatibility checks
Test old client/new server and new client/old server where rolling deployments permit. Add optional fields with sensible documented behavior; treat removals/semantic changes as breaking. Use contract tests and runtime fixtures for invalid/missing/new fields. Never silently change business semantics to fit a generated type.
