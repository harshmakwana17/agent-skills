# Query performance, indexes and capacity

Start with a reproducible workload: query shape, filters, sorts, joins, selectivity, representative data size, concurrency, latency percentiles, query count and connection limits. Record environment/version and cold/warm conditions. Estimate vs actual must remain separate. Use safe query plans first; EXPLAIN ANALYZE executes statements and may cause expensive work or side effects. Only execute approved safe workloads in isolated environments unless explicitly authorized. Redact literal personal data.

## Diagnosis workflow
1. Trace slow endpoint to query count and individual statements. Identify N+1, overfetching, unbounded results, lock waits, pool exhaustion, statistics or bad estimates.
2. Inspect plan: scanned vs returned rows, join strategy, sort/spill, estimated/actual cardinality, index use, I/O and buffers where supported. A sequential scan can be optimal; do not force indexes blindly.
3. Propose minimal changes: bounded projection, batching, predicate rewrite, composite index, pagination, query shape, transaction scope or data model. Verify index order matches filters/sort; partial, expression, covering and specialized indexes are version-specific.
4. Assess write amplification, storage, duplicate/redundant indexes and migration locks. Never remove unique constraints to improve writes. An unused index observation is not enough to drop it without review of representative cycles and dependencies.
5. Benchmark before/after with same workload and report actual evidence plus regressions. Update PERFORMANCE and DATABASE.

## Pagination and connection budget
Use stable order and unique tie-breaker, e.g. `(created_at,id)` for cursor pagination, with engine-compatible comparison and validated cursor. Preserve tenant filter. Offset pagination can be appropriate for small/low-cost lists; don't claim cursor solves mutable ordering without defining consistency. Pool budget: total possible processes × max connections per process + workers + operational headroom, constrained by engine/provider limits. Verify pool mode, prepared statement compatibility, timeouts, backpressure and connection cleanup. SQLite busy/locking handling differs from network pooling.

## Scaling decisions
Measure before adding read replicas, partitioning, sharding, distributed cache or search service. Specify replica lag/read-your-writes, shard-key distribution, routing and rebalance risk, cache invalidation and tenant isolation. Track disk growth, slow queries, lock contention and replica lag. For Firestore/MongoDB assess hot keys, index fan-out, bounded document sizes and provider costs. No arbitrary SLA or benchmark claims, unsafe live load tests or disabled durability.
