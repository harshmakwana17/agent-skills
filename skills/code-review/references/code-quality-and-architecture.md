# Code quality and architecture

## Design review
Assess whether module responsibilities match approved architecture and scale. Trace dependency direction and identify cycles, hidden global mutable state, leaky abstractions, inconsistent error handling, duplicated domain policy and unstable public interfaces. Verify data ownership and boundaries rather than demanding a specific folder pattern. A small service may not require repository/controller layers; a large system may benefit from explicit ownership and contracts.

## Maintainability checks
- Names describe domain intent and units; avoid misleading boolean names, overloaded flags and inconsistent vocabulary. Comments should explain invariant, rationale or non-obvious behavior, not restate syntax.
- Distinguish repeated appearance from repeated semantics. Consolidate shared behavior when it has a stable common contract; avoid a single all-purpose component with dozens of unrelated props. Verify all consumers before proposing extraction.
- Identify unreachable or unused code by static references, framework conventions, dynamic imports, lazy routes, feature flags, generated consumers, runtime telemetry where authorized and public exports. Do not delete based on grep alone.
- Check nullability, boundary values, time zones, numeric precision, currency minor units, ordering, async sequencing and exception propagation. Inspect type assertions and unchecked conversions. Avoid suppressing errors with broad catches or `any` just to silence tooling.
- Verify generated outputs and lockfile consistency; distinguish formatting-only changes from behavior changes. Preserve license notices and approved compatibility.

## Architecture finding examples
A centralized authorization policy duplicated in three handlers diverges after one update: identify differing logic, reachable permissions and minimal shared policy with per-handler tests. Similar two-line layouts with independent semantics are not necessarily duplication defects. A large function can be acceptable if cohesive and tested; report concrete testability or change-risk rather than arbitrary line limits.

## Remediation boundaries
Classify suggestions as localized correction, behavior-preserving refactor, contract change or architecture migration. Route large refactors and material design changes for separate impact analysis and approval. Do not replace approved stack, packages or styling approach for personal preference. Do not report design scores without an explicit rubric.
