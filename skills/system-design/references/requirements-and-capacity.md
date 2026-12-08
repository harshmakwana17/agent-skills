# Requirements and capacity estimation
## Requirements
Functional: actors, workflows, data actions, permissions, external systems, happy and failure paths. Nonfunctional: availability, latency percentile/window, throughput, concurrency, durability, privacy, accessibility, maintainability, operational cost and recovery. Prioritize must/should/could and non-goals. Every critical target needs owner, metric, measurement method and acceptance threshold. SLA is an agreement; SLO is an objective; SLI is a measured indicator. Do not infer a contractual SLA from an internal target.
## Estimation formulas
- Average RPS = daily requests / 86,400 seconds. Derive requests from actions × requests/action; include service-to-service traffic separately.
- Peak RPS = average × assumed peak factor, unless measured peak distribution exists. Use low/base/high scenarios and identify hot endpoints.
- Average in-flight requests ≈ throughput × average time in system (Little's Law under stable conditions); do not use p99 latency as the average without labeling approximation.
- Raw storage/day = writes/day × average stored bytes. Retained storage = daily storage × retention days; add indexes, replication, metadata, backups and growth separately. Compression assumptions require measurement.
- Bandwidth ≈ requests/s × payload bytes (then ×8 for bits/s), distinguish ingress/egress and protocol overhead.
- Availability error budget for time-based 99.9% over 30 days = 43.2 min; request-based budget uses eligible requests instead. Define exclusions explicitly.
## Illustrative scenario (not measured)
100,000 requests/day ≈ 1.16 average RPS; 10× peak assumption ≈ 11.6 RPS. At 100 ms mean service time, average in-flight at peak ≈ 1.16. 20,000 writes/day × 2 KB decimal = 40 MB/day raw, or 1.2 GB over 30 days before indexes/replication. Do not round away necessary headroom or assume these figures justify sharding.
## Cost and validation
List fixed and usage costs (compute, DB, cache, storage, egress, requests, logs, backups, third parties, on-call). Use dated provider rates, unit definitions and scenarios; avoid claiming current prices without verification. Validate with representative load, realistic data distributions, cold/warm caches and failure conditions. Measure saturation, queue depth, tail latency and cost, not just average throughput.
