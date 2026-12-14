# Cross-layer testing, debugging and handoff

## Evidence-based testing
Choose existing supported tooling first. For every requirement map tests to actual behavior; use isolated DB and test credentials, separate mock and sandbox evidence. Do not change tests merely to make faulty implementation pass.

| Test layer | Examples |
|---|---|
| Static | type checking, lint, build, server/client import boundaries |
| Unit/domain | invariants, permissions, state transitions, prices/limits |
| Contract | request/response schemas, invalid payloads, backward compatibility |
| Persistence | migrations, constraints, transactions, concurrency and tenant access |
| Integration | real service/API with isolated data; provider sandbox or labeled mocks |
| Browser E2E | user journey, refresh, route, auth, loading/errors, keyboard, responsive motion |
| Regression | unaffected features, routes, state and approved design |
| Operational | controlled timeouts, retries, health, recovery and measurable budgets |

Browser tests should prefer user-facing locators and reliable condition-based waits; avoid arbitrary sleeps. Verify visible outcomes and underlying persisted state when authorized. Test rapid repeated interaction and both motion directions; reduced-motion is a legitimate exception to animation. Cross-browser/device coverage must reflect actually available runtimes; emulation is not real-device evidence. For payments, test sandbox and separate webhook integration; a mocked checkout is not proof of provider integration.

## Debugging path
Reproduce with sanitized inputs and environment; record expected vs actual. Trace browser state/network → route/middleware → service → persistence/provider using correlation if available. Locate first violated contract rather than patching symptoms. Distinguish client validation, auth failure, CORS, cache, server errors, transaction conflicts, migration drift and provider delays. Preserve the original failing case; apply smallest authorized correction and rerun targeted plus regression tests. If fix requires new architecture/behavior, return to change request and approval.

## Handoff
List baseline revision and requirement IDs, actual changed files, contract/migration changes, commands with exit status and evidence, fixtures/environment, failures and skipped tests, known issues and remaining risks. Update actual-state docs without silently changing approved intent. Report next required approval. If test tools unavailable, state unverified status and concrete manual steps; do not simulate success. Never commit/push/merge/deploy just to finish handoff.
