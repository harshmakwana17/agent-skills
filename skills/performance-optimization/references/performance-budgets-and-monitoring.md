# Performance Budgets and Monitoring

## Budget design
Set approved route/cohort-specific targets from baseline, expected user experience and business requirements. A heavy editor may need different initial/interaction budgets from a landing page. Do not invent arbitrary universal byte, FPS or latency limits. Define metric, unit, aggregation, device/network/cache conditions, workload, sample count, allowed variance, owner and action if exceeded. CWV field guidance remains a reference, not a guarantee. Include guardrails for error rates, memory, accessibility, visual quality and cost.

| Example budget (illustrative only) | Measurement definition |
| --- | --- |
| Landing LCP | Field p75 by device; separate repeated lab median |
| Initial JS | Compressed transferred bytes per cold route, excludes approved async chunks explicitly |
| Editor interaction | Defined typing/paste/save sequence, interaction latency distribution |
| 3D scene | Frame-time distribution on agreed device/quality path, memory trend |
| API p95 | Fixed fixture/workload, concurrency, region and sufficient sample count |

## Monitoring options
Prefer existing approved reports and telemetry. RUM/web-vitals, server spans, error rates, bundle reports and synthetic checks can complement each other. Obtain approval before adding telemetry, monitoring provider, recurring job, budget enforcement or CI gate. Verify privacy/consent, sampling, retention, access control, collection destination, cardinality, cost and performance overhead. Do not transmit URLs with identifiers/query secrets, raw user input, private traces or credentials. Record missing field data or instrumentation gaps; do not substitute lab values.

## Regression process
Compare budget metrics only for comparable protocol, environment and version. Review changes to instrumentation or sample population. Distinguish measured breach from suspected drift; investigate variance and impacts. Notify owner in approved workflow, propose remediation and release recommendation; do not auto-deploy, auto-rollback or auto-block unless separately authorized and implemented. Keep manual budget guidance distinct from enforcement. Record results in PERFORMANCE.md and TESTING.md, approved targets and tradeoffs in DECISIONS.md.
