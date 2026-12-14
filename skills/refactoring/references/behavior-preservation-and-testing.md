# Behavior preservation and testing

Behavior equivalence is a scoped claim supported by tests and observations, not a guarantee from smaller code or a passing build. Coordinate with installed Software Testing and Performance Optimization skills when available. Tests may mutate data or contact paid providers; inspect permissions and run in isolated authorized environments.

## Characterization baseline
Record current revision, existing changes, runtime/OS/browser, lockfile, configuration and flags, test data, clocks, fonts, viewport and commands. Exercise the affected paths before editing. Distinguish desired behavior from actual behavior and known failures. Capture repeatable examples of outputs, errors, state, side effects and observable timing. If a baseline is unsafe or unavailable, flag it and narrow/defer the risky batch; do not claim equivalence. A known security defect is not a behavior to endorse; separate its remediation and approval.

## Test matrix
| Contract | Checks |
| --- | --- |
| UI | normal, loading, empty, error, disabled, themes, all supported breakpoints |
| Interactions | keyboard, focus, pointer, forms, selection, menu/sidebar reversals |
| Motion | start/mid/end, scroll, resize, reduced motion, remount, resource ownership |
| Rendering/SEO | source HTML, hydration, direct URLs, status, metadata, redirects, robots |
| API | status/headers/body, error shapes, pagination, ordering, compatibility |
| Auth/security | anonymous, authorized, forbidden, cross-tenant, validation, CSRF |
| Data | null/empty/duplicate, precision, transactions, concurrency, rollback |
| Integrations | sandbox failure, retry, timeout, idempotency, side-effect counts |
| Toolchain | build, lint, types, import resolution, dynamic entries, lockfile |

## Visual regression
Use same browser/platform, viewport, DPR, data, theme, fonts and deterministic clock where feasible. Capture baseline and after for representative states. Freeze time/animation only for a documented static check; also run motion checks without freezing. Mask only known irrelevant dynamic content with documented rationale; never mask affected UI to conceal regressions. Inspect diffs with an agreed tolerance and verify DOM, accessibility and interactions independently. Do not regenerate approved snapshots to silence failures. Use existing screenshot tooling (e.g. Playwright if installed); don't install it without permission.

## Comparison and evidence
For each check record test ID, command/steps, expected outcome, baseline result, post-change result, environment, artifact and status. Use PASS/FAIL/BLOCKED/NOT RUN/N/A with reason. Preserve existing assertions and coverage; don't weaken tests to accommodate unintended changes. Review new failures separately from pre-existing ones. For flaky tests use bounded repeats and record denominator; avoid retrying until pass. Include negative tests and actual state changes, not just happy paths. Report LOC, duplication or bundle metrics only with actual reproducible method and same scope. No invented scores, benchmark claims or full-parity statements beyond evidence.
