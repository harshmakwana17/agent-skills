# Backend and service documentation

Inspect service boundaries, route handlers, queues, background jobs, domain logic, integration adapters and configuration. Describe input/output contracts, responsibility, dependencies, data ownership, failure modes and lifecycle. Include startup/shutdown, timeout, retry, idempotency, concurrency and transaction semantics only when evidenced. Record public versus private interfaces and tenant boundaries.

For integrations document provider, API version, authentication mechanism, permissions, sandbox availability and callback contracts; never include actual credentials. Describe operational logging and health checks without exposing internal addresses or customer data. For background jobs distinguish scheduled configuration from evidence of successful executions. Do not trigger jobs, send notifications or run real transactions during a documentation task.

Trace a representative request from entry to result and failure; cross-check API docs, data models, runbooks and tests. Flag unknown operational behavior and incompatible contracts as issues. Acceptance: maintainers can locate service entry points, understand failure recovery and identify verification gaps.
