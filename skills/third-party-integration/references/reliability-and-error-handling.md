# Reliability and error handling

## Failure taxonomy
Classify local validation, authorization, configuration, provider rejection, rate limit, transient network/server error, unknown mutation outcome, schema drift and permanent business failure. Return safe application error codes and actionable user states; preserve correlation identifiers and redacted internal details. Do not return fake success or hide failure behind indefinite loading.

## Deadlines and retries
Set connection/read/total deadlines according to approved latency budget and runtime. Account for SDK automatic retries; avoid nested retry multiplication. Retry only transient safe reads or documented idempotent mutation intent. Respect Retry-After when applicable; use capped exponential backoff and jitter with max attempts and total deadline. Unknown payment, message or write outcome requires reconciliation before a new mutation. Non-retryable errors need correction or reauthorization, not automatic repeats. Cancel work when supported and safe; cancellation is not proof that provider did not execute.

## Queues and graceful degradation
Use bounded queue depth, concurrency and per-tenant fairness if asynchronous workload warrants it. Define lease/visibility timeout, retry schedule, maximum age, dead-letter/manual review, idempotency and operational alerts. Do not acknowledge jobs before durable acceptance. Use circuit breaker only if failure patterns justify it; define open/half-open recovery and ensure permission or payment decisions fail closed. Optional features may degrade with clear UI; cached private data requires tenant-scoped keys and approved freshness. Do not silently fail over to a provider with different cost or data policy.

## Diagnostics and evidence
Trace UI intent -> local request -> operation ID -> provider request ID -> event -> worker -> durable outcome. Observe latency percentiles, failure rates, rate limits, retry counts, backlog age, cost and reconciliation discrepancies. Redact credentials and private data. Compare measured baseline and after-change results under equivalent load. Test simulated outage, timeout after acceptance, 429, malformed response, restart, queue saturation, duplicate and prolonged failure. Report actual observed behavior and not-run live checks.
