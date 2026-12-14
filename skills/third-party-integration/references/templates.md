# Reusable integration templates

Copy only the relevant records into existing canonical project documents; do not create duplicate registries. Replace example field labels with actual evidence and decisions. Unknown values stay explicitly unresolved with owner and blocking phase. Never insert secret values. These are inert planning templates, not executable configuration.

## T01 — Provider selection (DECISIONS / INTEGRATIONS)
- Requirement ID, decision ID, owner, approved existing provider and constraints:
- Candidate, account/region/plan fit, capability source/date, SDK compatibility:
- Pricing unit/currency/date, forecast assumptions, limits, privacy and migration:
- Recommendation and alternatives, unresolved facts, selected provider:
- Status, approval scope/revision and evidence:

## T02 — Integration inventory (INTEGRATIONS)
| Integration ID | Purpose | Provider/account/environment | SDK/API version | Data flow | Authority | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

For each row link contract, credential-name record, budget, failure policy, webhook endpoints/event types, test evidence and recovery procedure. Record sandbox and production separately.

## T03 — External operation contract (API / ARCHITECTURE)
- Operation ID and consumer; actor, tenant, resource, permission:
- Validated request schema and server-owned fields:
- Provider operation/version; allowed outbound fields and destination:
- Response validation and domain mapping; accepted/confirmed/rejected/unknown outcomes:
- Idempotency scope/lifetime, timeout, retry classification, reconciliation and error contract:
- Acceptance cases, owner and approved revision:

## T04 — Credential and environment matrix (ENV / SECURITY)
| Variable name only | Environment | Credential class | Scope | Provisioning method | Owner | Rotation/revocation |
| --- | --- | --- | --- | --- | --- | --- |

Record public vs private, runtime boundary, expiry and leak response. Do not include values, example realistic tokens or private URLs.

## T05 — Payment and entitlement mapping (PRD / DATABASE)
| Internal plan/version | Provider product/price ref | Currency/unit | Billing interval | Confirmed state | Entitlement effect |
| --- | --- | --- | --- | --- | --- |

Document trial, renewal, asynchronous payment, grace period, cancellation, proration, refund/dispute, invoice/tax owner, approved state transitions and unique business intent. Payment authority and roles remain distinct.

## T06 — Communication template (INTEGRATIONS / CONTENT)
- Template ID/version, purpose, transactional/marketing classification, locale:
- Approved sender and recipient selection, consent/suppression, variable allowlist:
- HTML/text render, safe link policy, logical dedupe key, provider message mapping:
- Delivery/bounce/complaint status, retry and rate/cost limits, synthetic test recipient:

## T07 — AI operation profile (INTEGRATIONS / SECURITY)
- Provider/model/version and documented capability; approved purpose:
- Context sources and tenant filters, allowed data, region/retention policy:
- Input/output schema and bounds, streaming, cancellation, tool permissions:
- Request/tenant/global quotas, reservation estimate, usage settlement and fallback authorization:
- Evaluation fixtures, quality criteria, privacy and side-effect negative tests:

## T08 — Storage policy (DATABASE / SECURITY)
- Bucket/account/environment and private/public classification:
- Namespace, allowed actor/action, quota, allowed content/size:
- Signing method, expiry, supported constraints, finalize/scan/checksum:
- Cache/CORS policy, retention, orphan cleanup, deletion approval and recovery:

## T09 — Sync field mapping (INTEGRATIONS)
| Local field | External field | Direction/authority | Transformation | Null/conflict policy | Sensitive? |
| --- | --- | --- | --- | --- | --- |

Include stable external IDs, checkpoint rules, deduplication, loop prevention, tombstones and partial failure handling.

## T10 — Analytics event record (INTEGRATIONS / SECURITY)
- Event name, trigger, source, destination, consent category, purpose:
- Allowed properties and types, identity policy, retention, dedupe key:
- SPA/client-server delivery behavior, privacy test and consent withdrawal behavior:

## T11 — Webhook processing contract (API / DATABASE)
- Provider/account/environment, endpoint, event types and schema/version:
- Signature verifier/raw body requirements, secret name, replay policy:
- Scoped unique event key, business effect key, durable receipt and acknowledgement:
- Ordering/reconciliation, worker lease, retries, dead-letter/replay authorization:
- Invalid/duplicate/late/concurrent/crash acceptance cases:

## T12 — Cost and quota ledger (PERFORMANCE / DATABASE)
| Scope | Billing period | Approved cap | Unit/currency | Reservation | Settlement | Reconciliation |
| --- | --- | --- | --- | --- | --- | --- |

Record pricing evidence/date, expected/peak usage, fixed fees, egress, retries, concurrency, uncertainty and alert owner. Distinguish app-side caps from provider alerts.

## T13 — Reliability and incident runbook (MAINTENANCE)
- Integration/owner, symptoms and observable thresholds, safe correlation fields:
- Failure taxonomy, deadline/retry policy, queue and circuit breaker (if justified):
- Stop conditions, graceful degradation, reconciliation procedure, authorized recovery:
- Escalation, data/security impact, cost impact, evidence and post-incident review:

## T14 — Verification evidence (TESTING)
| Case ID | Requirement | Layer/environment | Command or procedure | Expected | Actual/redacted evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |

Status = PASS, FAIL, BLOCKED or NOT RUN. Record provider/SDK version, timestamp, fixture, cost approval and missing tools. Mocks are not live evidence.

## T15 — Migration and activation authorization (DEPLOY / DECISIONS)
- Current and target provider/account/environment, approved scope/revision:
- Data/ID mapping, capability gaps, staged validation, duplicate effect protection:
- Rollback/compensation, reconciliation, owner, stop conditions:
- Separate action approvals: provisioning, billable calls, DNS, live events, migration, Git and deployment:
- Actual cutover evidence, outstanding callbacks and old credential revocation plan:
