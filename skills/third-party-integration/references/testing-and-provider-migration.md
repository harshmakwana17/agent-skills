# Testing, migration and handoff

## Verification layers
| Layer | Evidence |
| --- | --- |
| Unit | Mapping, validation, state transitions, quota math |
| Contract | Provider fixture schema, error classification, version compatibility |
| Integration | Local database constraints, queue, real adapter with controlled fake endpoint |
| Sandbox | Authorized provider test operation and actual provider/local reconciliation |
| E2E | UI action, persistence, permissions, recovery and final status |
| Production | Separately authorized minimal scoped check only |

Mocks must be labeled; do not infer provider connectivity from them. Use synthetic accounts and scoped secrets, redacted evidence and approved budget. Verify negative cross-tenant and forged-event paths. Record command, timestamp, environment, version, expected/actual, status and blocker. Never use production customer records, live charges or notifications merely to test.

## Provider migration
Inventory current capabilities, SDK versions, IDs, account/tenant mappings, credentials, subscriptions, event history, data portability, pricing, contractual dependencies, URLs/DNS and user impact. Compare semantic differences rather than map incompatible statuses blindly. Design target mapping and compatibility plan; preserve existing records and permissions. Obtain affected-document and implementation approval. Separate migration preparation from actual live cutover authorization.

Use synthetic/staging backfill, checkpoints and reconciliation. If approved, shadow-read without duplicate writes; dual-write only with explicit authority, dedupe and defined source of truth. Do not create duplicate payments, emails, contacts or bookings. Plan reversible routing switch where possible; external irreversible effects need compensation. Define rollback conditions, ownership, timing, data consistency and old provider retention/revocation. Verify outstanding async events and delayed callbacks during overlap. Never assume subscription tokens/payment methods are portable; confirm provider-supported migration and consent needs.

## Handoff
Deliver integration inventory, approved environment names, setup instructions without secrets, test evidence, cost controls, monitoring signals, recovery runbook, unresolved gaps and separate production approval checklist. Update canonical docs, TASKS, PROGRESS and CHANGELOG with actual work; preserve historical decisions. No automatic deploy or Git actions.
