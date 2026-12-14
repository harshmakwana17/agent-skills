# Reusable API engineering templates

Copy only relevant sections into existing canonical documentation. These are drafting aids, not approval records or completed test evidence. Use stable IDs and replace placeholders with verified project information; unresolved in-scope decisions block implementation. Never store secrets.

## 1. Discovery decision record — DECISIONS.md
```yaml
question_id: Q-API-001
question: TBD
options: []
recommendation: TBD
answer: TBD
owner: TBD
affected_docs: [API.md, ARCHITECTURE.md]
blocking_phase: implementation
status: open
evidence: TBD
```

## 2. API operation specification — API.md
```yaml
operation_id: TBD
requirement_ids: []
protocol: TBD
method_path_or_operation: TBD
consumers: []
authentication: TBD
authorization: TBD
input_schema_ref: TBD
output_schema_ref: TBD
status_errors: []
side_effects: []
idempotency: TBD
limits: TBD
acceptance_test_ids: []
```

## 3. Protocol decision — ARCHITECTURE.md
| Option | Consumer fit | Hosting support | Security | Cost/complexity | Evidence | Decision |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | TBD | Proposed |

## 4. Authorization matrix — SECURITY.md
| Actor | Resource/tenant | Operation | Allowed condition | Visible/writable fields | Denied cases | Test IDs |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | TBD | TBD |

## 5. Error and client mapping — API.md
| HTTP status/protocol code | Stable machine code | Safe message | Client state | Retry/reconciliation | Evidence |
|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | TBD |

## 6. Pagination and query contract — API.md
- Resource and tenant scope: TBD
- Allowed sort/filter operators and fields: TBD
- Page mode, default/max page size: TBD
- Deterministic tie-breaker and cursor validation: TBD
- Consistency, empty and expired cursor behavior: TBD
- Query/index evidence and tests: TBD

## 7. Mutation reliability — API.md / DATABASE.md
- Idempotency key scope and payload comparison: TBD
- Atomic claim, in-flight and completed states: TBD
- Conflict, retention, replay and recovery policy: TBD
- Transaction/unique constraints, external effects and reconciliation: TBD
- Concurrent and duplicate request tests: TBD

## 8. Webhook contract — INTEGRATIONS.md
- Provider, environment, event version/types: TBD
- Verification algorithm/library, secret variable names, replay window: TBD
- Durable receipt, dedupe scope, acknowledgment and processing: TBD
- Ordering, retry, quarantine, reconciliation: TBD
- Authorized destination and outbound signing if applicable: TBD
- Signed synthetic fixtures and evidence: TBD

## 9. Realtime event contract — API.md
- Transport, event names/schema/version: TBD
- Connection and per-message auth, revocation: TBD
- Cursor/sequence, replay and snapshot behavior: TBD
- Heartbeat, reconnect, cancellation and backpressure: TBD
- Connection/message limits and fallback: TBD

## 10. Compatibility/release plan — DEPLOY.md
| Consumer/version | Contract change | Compatibility risk | Migration/test | Rollback | Approval |
|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | Pending |
Include supported-version policy, staged rollout, observed usage and approved retirement dates; do not guess deadlines.

## 11. Performance and observability record — PERFORMANCE.md
| Metric | Target | Baseline | Actual | Workload/environment | Evidence |
|---|---|---|---|---|---|
| p95 latency | TBD | NOT RUN | NOT RUN | TBD | TBD |
Document quotas, cache/TTL/identity scope, timeouts, retries, payload budgets, redaction and alert ownership.

## 12. Verification and handoff — TESTING.md / PROGRESS.md
| Test ID | Requirement/operation | Environment/version | Command or observation | Expected | Actual | Status |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | TBD | TBD | NOT RUN | NOT RUN |
Record changed files, canonical spec revision, actual results, remaining blockers, consumer compatibility, docs synced and separate release authorization. A generated spec, mock or approval field is not a verified deployment.
