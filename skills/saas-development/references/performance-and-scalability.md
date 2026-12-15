# Performance And Scalability

## Purpose and prerequisites
Establish measured workload, latency, error and resource baselines. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Profile before optimizing; bound concurrency and payloads; inspect indexes and connection pools; load test approved environments; choose scaling based on bottleneck.

## Example acceptance scenario
Slow list endpoint has N+1 queries; measure and optimize before proposing microservices.

## Deliverables and verification
Baseline, target, load profile and before/after measurements. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Measurement defaults
For public web experiences, good Core Web Vitals thresholds are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile. Separate field data from synthetic lab runs; do not claim INP field success from a Lighthouse result alone. Define API p95/p99, error rate, saturation and tenant workload budgets separately with the owner. See [sources](sources.md).
