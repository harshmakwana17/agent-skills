# Backend and API Performance

Inspect runtime, framework, deployment region, serverless/container architecture, API contracts, auth/tenant rules, queues, external providers and data access. Use existing telemetry and isolated synthetic workload. Do not run load tests or paid calls against production without separate explicit authorization, budgets and stop conditions.

## Diagnose latency
Trace per-request path with request IDs and redacted spans: queueing, connection, auth, validation, application CPU, database, external API, serialization, network and cold start. Record p50/p95/p99 only with adequate sample counts, throughput, error/timeout rate, concurrent users, payload sizes and CPU/memory/connection saturation. Distinguish time to first byte from total completion; streaming can improve perceived latency without reducing total work. Do not compare different regions/workloads as equivalent.

## Candidate improvements
- Remove measured request waterfalls; parallelize only independent operations within bounded concurrency, downstream quotas and connection limits. Preserve authorization order and transactional consistency. Avoid unbounded Promise.all across user-controlled input.
- Use pagination, filtering and projection to reduce payload and query work without silently changing API contracts or exposing private fields. Version changes or compatibility plan require approval. Compress appropriate response bodies, consider CPU overhead and sensitivity; keep security constraints.
- Cache only correctly scoped, safe data with documented freshness/invalidation. Never bypass server authorization or cache private responses publicly. Use connection pooling and keepalive where runtime supports them; avoid overload or exhausting shared services.
- Move noncritical long-running tasks to approved background processing with durable status, bounded retries, idempotency and failure handling. Do not change synchronous business guarantees, payment reconciliation or required ordering without approval. Distinguish cold starts and warm requests; optimize dependencies and startup only when measured.
- For AI/provider APIs, measure first token/total latency and usage/cost; use approved model/streaming, timeouts and budgets. Never silently downgrade model quality or bypass quota/security. Preserve deterministic business validation and fallback contracts.

## Verification
Use controlled fixtures and authorized request volume; measure same concurrency, dataset, region/cache state and errors. Verify API schemas, rate limits, roles, tenant boundaries, cancellation, retries, duplicate prevention, data consistency and existing UX. Stop on unexpected cost, real data or overload. Report cost and resource tradeoffs alongside latency.
