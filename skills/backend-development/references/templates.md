# Reusable backend templates

Use these sections inside existing canonical documents or approved task records. Do not create duplicate documentation automatically. Replace placeholders with confirmed facts, proposed choices, TBD or reasoned N/A. Record actual approval and test evidence only.

## 1. Stack decision (DECISIONS / ARCHITECTURE)
- Decision ID; requirement IDs; current stack and constraints:
- Options, compatibility evidence and version:
- Trade-offs (maintenance, security, deployment, cost):
- Proposed selection and rationale:
- Owner answer/delegation; affected paths; blocking status:
- Approval revision and scope:

## 2. Backend module specification (ARCHITECTURE)
- Module, owner, requirements, responsibility and non-goals:
- Public operations, dependencies, data ownership and boundaries:
- Authorization policy; configuration names; error behavior:
- Transaction and external side-effect strategy:
- Acceptance tests; observability; rollout and rollback:

## 3. Business operation contract (REQUIREMENTS / PRD)
- Operation ID; actor; use case; inputs; eligibility:
- Preconditions and invariant(s):
- Allowed prior state -> action -> next state:
- Atomic writes; side effects; idempotency identity:
- Expected response; rejection; partial failure/recovery:
- Given/when/then acceptance criteria:

## 4. API operation (API)
- Method/path or operation/version; consumer; requirement IDs:
- Auth and resource policy; request schema, bounds, example (synthetic):
- Response/status/error schema; pagination; idempotency:
- Compatibility and timeout behavior:
- Contract, permission and failure cases:

## 5. Data integrity and transaction (DATABASE)
- Entities; ownership; unique/FK/check constraints or equivalents:
- Transaction boundaries; isolation/locking/atomic update:
- Concurrent scenario and expected invariant:
- Retryable conflicts; retry bound; external-effect separation:
- Query/access patterns; test evidence:

## 6. Access matrix and threat model (SECURITY)
- Asset/trust boundary; actor; action; scope; allow conditions:
- Deny case; field filtering; applicable endpoint/job/storage/channel:
- Abuse case; control; evidence/test ID; residual risk:
- Session/secret/retention policy; owner decision:

## 7. Migration plan (DATABASE / DEPLOY)
- Current/target schema version; change and affected clients:
- Data volume/locks; compatibility; backup and restore evidence:
- Expand/backfill/contract or alternative; verification checkpoints:
- Abort criteria; rollback/roll-forward; data-loss risk:
- Target environment; authorized execution scope; actual result:

## 8. Job/realtime/cache specification (ARCHITECTURE / INTEGRATIONS)
- Trigger/transport; payload; tenant/identity scope:
- Delivery/consistency model; dedup key; ordering:
- Timeout/TTL/lease; retries; limits; failure path:
- Revocation/invalidation/resync; monitoring:
- Failure and concurrency test cases:

## 9. Provider integration contract (INTEGRATIONS)
- Provider/version; sandbox vs production; required variable names:
- Data sent/received; scopes; official contract:
- Signature validation; durable event identity; reconciliation:
- Rate limits/timeouts; retry classification; failure recovery:
- Authorization for external effects; test evidence:

## 10. Performance and incident checklist (PERFORMANCE / MAINTENANCE)
- Workload assumptions; SLO and resource budget; environment:
- Baseline and measurement method; bottleneck and evidence:
- Proposed change; regression/abort threshold:
- Alerts, health, owner/runbook; RTO/RPO and recovery:
- Actual before/after evidence; remaining gaps:

## 11. Backend verification report (TESTING)
| Test ID / requirement | Command or procedure | Environment / fixture | Actual outcome | Pass / fail / not run | Evidence / blocker |
|---|---|---|---|---|---|
| TBD | TBD | TBD | Not executed | Not run | TBD |

Include negative auth, concurrency, rollback, duplicate delivery, failure paths, regression and actual scope of provider testing. Never represent this template as test execution.

## 12. Task handoff (TASKS / PROGRESS)
- Approved baseline/plan revision and task/requirement IDs:
- In-scope work; paths; actual changes and decisions:
- API/data impacts; migrations/integrations not executed:
- Tests run, outcomes, skipped checks and blockers:
- Known issues/risks; synchronized docs; next action:
- Separate commit/deploy/production authorization status:
