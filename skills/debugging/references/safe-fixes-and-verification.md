# Safe fixes and verification

## Before implementation
Provide bug ID, cause/confidence, exact proposed files and behavior change, alternatives, affected docs/consumers, side effects, security, regression checks and recovery plan. For material scope changes update relevant draft docs and obtain approval of revision AND plan; diagnosis alone authorizes no edits. Preserve existing code, UI, motion, auth, API and data. Confirm current Git diff and scope; stop if stale approval or overlapping user edits cannot be safely separated.

## Minimal correction
Correct causal defect, not symptom. Avoid broad rewrites, blanket delays, ignored exceptions, disabled tests, weak types, disabled security, dummy responses and unrelated formatting. Use existing conventions, stack and shared components. Temporary debug instrumentation must be scoped, redacted and removed when no longer needed; preserve user logs. If remedy fails, record evidence and remove/revert only agent-owned changes safely with authorization where required; do not discard user work.

## Verification matrix
- Exact original failing scenario, with same preconditions; record before and after.
- Positive control, negative boundary and adjacent user journeys.
- Relevant unit/integration/browser tests, production build and persistence after refresh.
- Roles/tenant boundaries, concurrency, failure/retry and data invariants where applicable.
- UI/animation parity, responsive and accessibility states where applicable.
- Review diff, temporary artifacts, lockfile/dependency changes, secrets and docs.
Use actual command, exit status, observed result and environment for every check. Mark PASS/FAIL/BLOCKED/NOT RUN/NOT APPLICABLE. No claim of full regression coverage unless actually tested. A failing test cannot be deleted merely to make the suite green.

## Handoff
Classify verified in tested scope, implemented/unverified, mitigated or unresolved. Update BUGS, KNOWN-ISSUES, TESTING, TASKS, PROGRESS, CHANGELOG and affected canonical docs with authorization. Report residual risks, test gaps and next action. No commit, push, merge, release or deployment automatically.
