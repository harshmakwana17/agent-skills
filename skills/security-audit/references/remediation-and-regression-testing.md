# Scoped fixes and safe verification

## Plan
For each finding propose root-cause fix, alternatives, affected files/contracts, expected control, impact on UI/motion/features, migration implications, dependency changes, verification matrix, rollback and residual risk. Prioritize by severity, exposure and dependencies. Update affected canonical documentation draft and obtain approval for current revision and plan. Separate emergency containment from permanent remediation; live changes need separate authority.

## Implementation
Make minimal targeted changes preserving approved design, animations, legitimate functionality, data, SEO and API compatibility wherever possible. Security-required behavior change must be explicitly reviewed and documented. Do not bypass MFA, RLS, CSRF, TLS, validation or authorization to make a test pass. Do not hide failures, suppress warnings, weaken tests or add broad exemptions. Preserve user work and keep unrelated refactoring separate.

## Verification
Capture failing baseline or static evidence; use authorized synthetic fixtures and tests for allowed and denied paths, role/tenant matrix, side effects, concurrency and relevant feature regressions. Re-run applicable scans with same scope/version or document differences. Verify deployed settings only when separately authorized. Record commands, exit status, test counts, environment, revision, redacted artifact and limitations. Distinguish implemented fix from verified fix. If test cannot run, mark FIXED–NOT VERIFIED/BLOCKED.

## Recovery
Define rollback that restores safe state without reintroducing exposure; if reversal would reopen a risk, stop and seek safer mitigation. No destructive reset, credential rollback to compromised value or user changes overwrite. Coordinate Debugging, Software Testing, Code Review and Git skills. Update BUGS, SECURITY, TESTING, DECISIONS, CHANGELOG and release checklist only within approved scope.
