# Testing and regression review

## Review test quality
Map tests to requirements and changed risk. Inspect assertions, fixtures, setup/teardown, mocks, isolation, failure cases and determinism. A test that only checks a success toast or status code may miss durable persistence, authorization or side effects. Verify that assertions would fail if the behavior broke. Distinguish tests of a mock from real integration and browser E2E.

Check baseline failures and flaky tests; do not attribute them automatically to a change. Compare same commands/config on known baseline and reviewed head where feasible without overwriting the worktree. Avoid test changes that weaken assertions or skip failures merely to pass. Test coverage percentage measures executed lines/branches, not correctness; do not invent coverage or require an arbitrary target unless approved.

## Execution safety
Read scripts and configs before running them. Build/test/lint commands may write artifacts, install dependencies, start services or call external APIs. Use authorized isolated temporary paths, synthetic fixtures, sandbox accounts and bounded resources. Never run unknown scripts or untrusted PR code with production credentials. No network writes or billable calls without separate authorization. Report missing runtime/tool/data as blocked; do not install dependencies automatically.

## Regression matrix
Cover impacted user journeys and unchanged critical behavior: normal/empty/error states, cross-user/role access, persistence after refresh, API compatibility, concurrent requests, responsive layout, motion cleanup, keyboard and reduced motion, migration and rollback if relevant. For each test record expected result, command/environment/revision, actual result and status PASS/FAIL/BLOCKED/NOT RUN/N/A. PASS requires observed outcome and assertions; planned cases are NOT RUN. Existing CI results belong to the exact SHA; stale green checks do not verify new code.

## Review conclusion
Separate static review, executed checks and release readiness. If key tests are unavailable, specify remaining risk and next evidence needed. No automatic release or commit. Route deeper test design/execution to Software Testing when installed.
