# Reusable QA templates

Copy only relevant templates into existing canonical project documents with real values. Angle-bracket fields are template slots, not completed evidence. Never store secrets. These 16 templates are examples, not new mandatory master docs or an automation gate.

## T01 — Test strategy
```markdown
Scope / exclusions:
Approved requirement revision and candidate SHA:
Critical workflows, roles and risk:
Supported browsers, devices and environments:
Existing tools / proposed changes:
Test levels and case selection:
Allowed side effects, cost / traffic / duration limits:
Fixture isolation and cleanup:
Acceptance thresholds / artifacts:
Approval reference / unresolved decisions:
```

## T02 — Requirements traceability matrix
| Requirement ID / source | Risk | Test ID(s) | Level | Required environment | Expected | Actual status / evidence |
| --- | --- | --- | --- | --- | --- | --- |
| R-ID | High | QA-ID | E2E | Sandbox | Approved outcome | NOT RUN |

## T03 — Test case
```markdown
ID / title / requirement ID:
Priority / risk / type:
Revision / environment / role:
Preconditions / fixture ownership:
Steps (numbered):
Expected outcome (include durable state and denied side effects):
Actual outcome / evidence:
Attempts / final status:
Cleanup / limitations:
```

## T04 — Tool and environment approval
```markdown
Existing tool / version / command / script review:
Proposed tool / version / reason / alternatives:
Files, dependency and lockfile changes:
Target fingerprint (no secrets), browser binaries:
External endpoints, accounts and modes:
Allowed writes / requests / cost ceiling / timeout:
Cleanup and recovery:
Approval / date / exclusions:
```

## T05 — Test run record
| Run ID / revision | Command / version | Env / fixture | Discovered / executed | First attempt / retries | Exit code | Artifact / limitation |
| --- | --- | --- | --- | --- | --- | --- |
| RUN-ID | existing script | isolated | record actual | record actual | record actual | approved location |

## T06 — Browser and responsive matrix
| Route / state | Engine / version / OS | Device real or emulated | Viewport / DPR / input | Expected | Actual / evidence |
| --- | --- | --- | --- | --- | --- |
| Page | Chromium | Emulated | approved width | no clipping | NOT RUN |

## T07 — Visual baseline review
```markdown
Baseline revision / owner approval:
Candidate revision / route / state:
Browser / OS / DPR / fonts / theme / fixture / scroll:
Motion treatment / dynamic masks and reasons:
Threshold and justification:
Expected / actual / diff artifact:
Meaningful changes and investigation:
Baseline change requested? explicit approval reference:
Result / remaining uncertainty:
```

## T08 — Animation and 3D lifecycle
| Test ID | Animation/scene owner | Trigger / checkpoint | Timing / geometry / state | Repeat mount/resize | Cleanup evidence / reduced motion | Result |
| --- | --- | --- | --- | --- | --- | --- |
| MOT-ID | actual component | actual event | approved outcome | planned count | record actual | NOT RUN |

## T09 — API contract and permissions
| Test ID | Method / redacted path | Actor / fixture | Expected status / schema | Expected state / no side effects | Actual / correlation / result |
| --- | --- | --- | --- | --- | --- |
| API-ID | approved route | ordinary synthetic user | approved contract | expected invariant | NOT RUN |

## T10 — Data isolation and provider matrix
| Dependency | Local / sandbox / mock | Target fingerprint | Fixture IDs / owner | Allowed writes/cost | Cleanup verification | Evidence limit |
| --- | --- | --- | --- | --- | --- | --- |
| DB/provider | actual mode | no credentials | owned synthetic | approved limits | record | simulated or real |

## T11 — Accessibility and performance evidence
| Scope / case | Standard or approved budget | Tool / device / settings | Expected | Actual / unit / repeat count | Manual gap / artifact | Status |
| --- | --- | --- | --- | --- | --- | --- |
| A11Y/PERF-ID | approved target | actual | approved | record | record | NOT RUN |

## T12 — Bug report
```markdown
BUG-ID / linked requirements and tests:
Title / severity P0–P4 / confidence:
Candidate revision / environment / browser / role:
Preconditions / reproducibility count:
Steps:
Expected:
Actual:
Redacted evidence / impacted features:
Baseline vs introduced / product vs harness vs unknown:
Root cause (confirmed only if evidence):
Recommended fix plan / approval status:
Verification cases / owner:
```

## T13 — Flaky test ledger
| Test ID | First failure / artifact | Rerun outcome / seed | Environment / hypothesis | Root cause confidence | Quarantine approval / expiry / replacement | Final status |
| --- | --- | --- | --- | --- | --- | --- |
| QA-ID | record | record | record | unknown | none | FLAKY |

## T14 — Regression verification
| Change / approval | Baseline revision / result | Candidate revision | Original bug test | Affected cases / before-after | Remaining regression | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| FIX-ID | actual | actual | actual | actual | actual | approved artifact |

## T15 — QA summary report
```markdown
Candidate SHA / dirty status / scope / exclusions:
Environment and tool versions:
Planned cases (denominator) / parameterized executions:
PASS / FAIL / FLAKY / BLOCKED / NOT RUN / approved N/A:
First attempt vs retries / skipped / expected-fail details:
Requirements covered / gaps:
Code coverage (type/config/denominator, if measured):
Baseline defects / new defects / severity and owners:
Mocked vs real integration / device coverage:
Commands, exit codes and redacted artifacts:
Remaining risks / proposed actions:
Recommendation and reason (not deployment permission):
```

## T16 — UAT and release readiness
| Requirement / criticality | Human-readable acceptance step | Evidence / status | Risk / owner | Human approval / date |
| --- | --- | --- | --- | --- |
| R-ID | approved flow | NOT RUN | record | pending |

Record candidate revision, outstanding P0/P1, critical unknowns, approved exclusions, rollback readiness and recommendation. Human sign-off and separate deployment authorization are not automatically implied.
