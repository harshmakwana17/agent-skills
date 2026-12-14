# Discovery and test strategy

## Intake and risk
Read canonical requirements, design, acceptance criteria, user flows, architecture, API contracts, known issues and actual feature inventory. Do not ask for facts already recorded. Ask focused questions about unresolved targets, supported browsers, user roles, business-critical flows, data sensitivity, test environment, integrations, budgets and sign-off. Existing defects are not new acceptance criteria. Record requirements ambiguity rather than guessing. Define release candidate SHA, deployment identity and environment.

Build a risk register: severity of failure, likelihood, exposure, recovery difficulty and affected actors. Prioritize data integrity, authentication and authorization, checkout, irreversible actions, primary navigation, core user tasks and accessibility. Include positive, negative, boundary, recovery, interruption, concurrency and persistence cases as applicable. For an agency site, map every relevant template and route family; for SaaS, map role × workflow × state. Avoid an unbounded Cartesian product: cover risky combinations, distinct templates, supported browser differences and boundary values. Explain sampling, exclusions and residual risk.

## Traceability matrix example (illustrative)
| Requirement | Risk | Test cases | Level | Expected evidence |
| --- | --- | --- | --- | --- |
| R-01 contact submission | High | QA-01 valid, QA-02 invalid, QA-03 provider failure | Component + E2E + integration | Validation, submission and authorized sandbox delivery |
| R-02 tenant isolation | Critical | QA-04 own resource, QA-05 other tenant | API + DB | Authorized access, denied cross-tenant read/write |
| R-03 responsive menu | Medium | QA-06 keyboard, QA-07 touch, QA-08 breakpoint | Browser/manual | Accessible names, focus, no clipping |

Map every requirement to evidence or an approved exclusion; identify gaps. Do not report untested requirements as covered just because a test exists. Separate test case definition from individual executions by parameter/environment. Define expected outcome using approved requirements, not current broken behavior. Include existing failure baseline and relevant upstream/downstream features.

## Plan approval
List files and scripts, testing framework versions, target URLs/accounts, fixture ownership, allowed side effects, cleanup, max duration/requests, retry budget, paid-service exclusions, expected artifacts and exact scope. Audit stays read-only; obtain approval for new setup, tests, changed baseline or application fixes. For existing safe runs explicitly requested, no duplicate approval unless scope/risk changes. Reuse canonical project documentation. If a tool or environment is missing, report blocker and propose a smaller meaningful check; do not fabricate a browser result.
