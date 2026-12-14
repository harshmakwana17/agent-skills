# Testing, debugging and handoff

Bind each approved requirement to acceptance criteria and tests. Use existing runner and framework; do not install new test tools without approval. Test with isolated DB/schema, deterministic synthetic fixtures, temporary storage and sandbox provider credentials. Verify target environment before any write. Do not use live customer data or production services by default.

| Layer | Evidence |
|---|---|
| Unit | Business invariants, transition rules, validators, error mapping |
| Integration | Real persistence constraints/rollback, actual handlers, middleware and auth |
| Contract | Request/response compatibility, error cases, client expectations |
| Security | Anonymous, wrong role, object/tenant isolation, forged inputs, abuse limits |
| Concurrency | Duplicate requests, simultaneous quota writes, transaction conflicts |
| External | Signature handling, duplicates, timeout, retry, out-of-order, sandbox reconciliation |
| Reliability | Queue restart, cache miss/outage, connection exhaustion, shutdown |
| Regression | Existing feature behavior, compatibility and approved workflows |
| Performance | Authorized representative load and measured latency/resource use |

Debug: reproduce in safe environment, capture exact observed/expected behavior, collect minimal redacted logs, isolate failing boundary, form hypothesis, test smallest fix, rerun relevant regression and document root cause. If reproduction unavailable, label uncertainty; do not make broad speculative edits. Refactor with characterization tests and preserve contracts. Security issue: avoid disclosing sensitive data, stop unsafe operations, report affected scope and remediation proposal. Do not bypass validation/auth to make a test pass.

Test report includes commands, environment/runtime, fixture scope, exit codes and counts, actual observed outcome, artifacts if available, failures/skips and why, remaining risks. Mocked vs actual provider vs live explicitly separated. If tests cannot run, state blocker and manual verification steps; never mark them passed. Never weaken tests or remove assertions to hide regression. Record changes in TASKS/PROGRESS/CHANGELOG/TESTING and known issues; do not alter approved requirements to fit observed failure. Release/migration/commit remains separately approved.
