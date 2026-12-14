# End-to-end performance and observability

Establish measurable targets from PERFORMANCE.md and REQUIREMENTS.md. Record device, browser, network, data volume, concurrency, environment and measurement method. Avoid blanket 60 FPS, perfect Lighthouse or security claims.

| Layer | Observe | Candidate improvements |
|---|---|---|
| Browser | LCP, INP, CLS, long tasks, bundle/asset size | reduce unnecessary JS, optimize assets, stable layouts, defer noncritical work |
| Network | waterfall, request count, payload, cache behavior | consolidate redundant fetches, compression, correct cache scope |
| Server | latency distribution, errors, CPU/memory, saturation | profile hot paths, bounded concurrency, safe timeouts |
| Data | query plans, lock time, pool saturation, row counts | justified indexes, pagination, avoid N+1, short transactions |
| Provider/jobs | backlog, retries, failure rate, event age | bounded queues/retry, reconciliation, backpressure |

Use correlation IDs across UI error reports, API logs, jobs and provider events when justified; never include credentials or unnecessary personal data. Record structured redacted events, error classes, resource and availability indicators. Do not treat a correlation ID as a secret or authorization token. Distinguish synthetic lab measurements from real field data; INP and user-experience claims need appropriate interaction evidence. Use actual baseline and after results, verify correctness and isolation when adding caching. Do not cache private responses publicly.

## Failure and resource budgets
Set request deadlines, concurrency and retry bounds, page sizes, upload limits, job lifetimes and graceful shutdown policy. Fail with safe actionable errors and accurate pending states. Use graceful degradation only where approved; never bypass access checks or financial invariants for availability. Test overload/failure in controlled environments. Start simple and add caches, queues or scaling after evidence or concrete requirements.
