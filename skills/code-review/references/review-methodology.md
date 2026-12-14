# Review methodology

## Trace behavior instead of searching for patterns alone
1. Establish expected behavior from approved requirements, public contracts or explicit user request. Read implementation and tests for actual behavior; do not assume tests define correct requirements.
2. Map entry point → input validation → authorization → business rules → persistence or side effect → response → client state. Inspect error, empty, cancel, retry, concurrency and unauthorized paths, not only happy path.
3. For a candidate issue, identify a feasible trigger, affected user/data, exact code path and evidence. Check surrounding guards, middleware, constraints, library defaults and installed versions before claiming it. Search other call sites and configuration. Compare baseline to distinguish new vs pre-existing.
4. Reproduce where authorized using local synthetic data, isolated fixtures or existing safe test tooling. Record command, revision, environment and actual output. If a runtime is unavailable, distinguish static proof from suspected runtime effect.
5. Deduplicate findings by root cause. A failure in one guard that impacts several endpoints is one finding with affected locations, unless distinct fixes or risk ownership justify separation.
6. Evaluate smallest compatible correction; include expected behavior, acceptance tests and side effects. Separate necessary changes from stylistic suggestions. Do not provide a giant rewrite as the default recommendation.

## Evidence strength
- Direct static proof: e.g. a reachable branch returns a mismatched contract, or an unguarded sensitive operation with all relevant guards inspected. A runtime test is valuable but not necessary to establish an unambiguous static defect.
- Reproduced: controlled execution demonstrates the failure with exact setup and result.
- Suspected: plausible risk but missing path, environment, version, data or mitigation evidence. Record what would confirm/disprove it.
- Invalidated: a guard, test or version-specific behavior disproves the initial concern. Do not retain it as an actionable bug.

## Review discipline
Use linter, static scanner and type checker results as leads, not as final findings. Check tool configuration and coverage. A failing baseline test is not automatically introduced by a PR. A passing test may miss meaningful assertions. Avoid treating code length, duplication count, complexity threshold or package age as proof of a defect without context. Identify whether a suggestion is in approved conventions, an objective defect or a preference.

## Example
A route filters records by user-supplied workspace ID. Before flagging a cross-tenant leak, inspect session verification, membership lookup, query policy, privileged database client, caching and all return paths. If ownership check is demonstrably absent and the route is reachable, report the concrete affected records and a safe synthetic negative test. If policy is inaccessible, mark the risk suspected and specify required evidence. Never run the experiment against real users.
