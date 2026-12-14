# Testing, debugging and handoff

Verify scope, approval, environment and fixture ownership first. Use local/test services and synthetic data. Do not point default commands at production or run unauthorized scanning/load tests. Never print live tokens. Tool absence is NOT RUN, not PASS.

## Test pyramid and evidence
| Layer | Evidence |
|---|---|
| Contract | parse/lint schema; validate examples; generated-client compatibility |
| Unit | input parsing, permission decisions, error mapping, idempotency state |
| Integration | real authorized test server and database, transactions, rejected-write absence |
| Security | wrong role, cross-tenant object, field exposure, expired token, CORS/CSRF, limits |
| Realtime/webhook | signed synthetic event, duplicates, stale event, disconnect/reconnect, ordering |
| E2E | actual client action, response, persisted outcome and refresh/reconciliation |
| Performance | controlled workload, baseline and measured comparison |
Use project-approved tools (e.g. existing test runner, HTTP client, contract checker or browser E2E) only when installed or separately approved. Do not invent command names/results. Record exact command, environment, fixture version, outcome and relevant sanitized evidence. For destructive negative tests use isolated data and verify no unintended side effects.

## Debug workflow
1. Capture reproducible request and expected contract with sanitized data. Confirm endpoint, method, version, identity, environment and timestamps.
2. Reproduce in authorized test environment. Trace correlation ID through gateway, validation, authorization, service, database and provider. Distinguish CORS/browser policy from server denial, timeout from rejection, stale cache from data loss, and partial GraphQL errors from HTTP failure.
3. Identify root cause before changing code. Preserve approved response contract; material changes require new approval. Do not suppress errors, disable auth or hardcode successful responses.
4. Add failing regression scenario, implement smallest authorized fix, rerun relevant positive/negative tests and verify actual state. Document remaining uncertainty. Reconcile uncertain write before retry.

## Handoff
Record operation IDs and changed files; source contract/version; consumer compatibility; permission matrix; environment variables (names only); test commands/results; rollout/deprecation, monitoring and recovery notes; open risks and required approvals. Update canonical API.md, TESTING.md, TASKS.md, PROGRESS.md and CHANGELOG.md plus other affected docs. Distinguish implemented, verified, blocked and deployed; no claim of production readiness if required runtime tests unrun. No unauthorized Git or release actions.
