# API performance and reliability

Set approved service-level objectives, workload and measurement method. Track p50/p95/p99 latency, throughput, errors, saturation, payload size and cost as relevant. Record environment, version, dataset, concurrency, warm/cold cache and time window. Optimize measured bottlenecks, not guesses.

## Resource budgets
Define request/body size, query/page limit, concurrent operations, connections, timeouts, retry budgets and per-principal/tenant/operation quotas. Apply limits at suitable gateway/service layers; IP-only quotas may penalize shared networks and are not identity controls. Return 429 with documented retry guidance when appropriate. Bound background work and expensive provider calls; do not claim a distributed limiter works across instances unless verified. Use cache only where semantics and privacy permit; partition by identity/tenant/variation, avoid shared caching of private responses, set TTL and invalidation strategy. Coordinate indexes and N+1 query fixes with database skill.

## Retry and idempotency
For retriable writes, define stable idempotency key scope (tenant, principal, operation), canonical payload hash, durable atomic claim, in-flight behavior, replay response and retention window. Reject conflicting payload for same key. Store completion and effect consistently; reconcile unknown provider outcomes. Coordinate database uniqueness and provider-supported idempotency; a process-local map does not provide distributed durable dedupe. Do not retry arbitrary POST/PATCH or blindly resend payments. Safe/idempotent semantics do not eliminate deadline and side-effect considerations.

Use per-call deadlines, bounded backoff with jitter, Retry-After as applicable, cancellation propagation and dependency isolation. Use circuit breakers/bulkheads only when justified. For long jobs return accepted status and protected polling/stream endpoint. Define queue backpressure and operator recovery. Avoid unbounded retries, fallback to privileged access or claiming exactly-once effects.

## Observability
Generate or validate correlation IDs; propagate trusted trace context. Capture method/route template (not sensitive raw URL), outcome, latency, dependency and retry metadata. Avoid tokens, headers, sensitive query strings, bodies and unbounded high-cardinality labels. Define alert thresholds, ownership and escalation. Trace client-to-service-to-database without exposing data. Run load tests only in authorized isolated environment with limits; compare like-for-like results. Report unmeasured targets as targets, never as achieved metrics.
