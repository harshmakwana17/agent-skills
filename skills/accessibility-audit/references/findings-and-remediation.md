# Findings and remediation

Separate confirmed barriers, suspected candidates and optional enhancements. Map exact WCAG version, criterion and level when relevant; verify exceptions and applicability from normative sources. Assign stable A11Y IDs, affected routes/component/state and revision, sanitized evidence, expected/actual outcome, impacted users/task, breadth, workaround, confidence, severity, remedy and verification. Group shared root causes with affected instances; don't count duplicate automated flags as independent root causes.

| Priority | Impact rubric |
| --- | --- |
| P0 critical | Essential journey impossible for affected users, widespread severe barrier or safety risk. |
| P1 high | Major independent action blocked or serious repeated barrier. |
| P2 medium | Material friction or limited task barrier with workaround. |
| P3 low | Minor verified barrier with limited impact. |
| P4 suggestion | Optional enhancement, including outside-target criterion if no target failure. |

Severity is not WCAG level; confidence is independent of impact. Example: keyboard cannot exit an editor (confirmed 2.1.2 failure if no accessible exit), evidence is actual key sequence and current focus. Recommend discoverable standard exit mechanism and regression tests for existing shortcuts. Do not assume a particular fix before inspecting editor configuration.

Produce ranked remediation plan with alternatives, affected files/tokens, visual differences, security/performance impact, regression and rollback. For color changes show measured alternative contrast; for motion offer equivalent static path. Preserve approved UI where possible but never claim known barriers pass to protect aesthetics. Obtain specific approval for modifications, dependency changes and any redesign. Apply small batches; stop if scope changes. Re-test before marking fixed. Use [templates](templates.md) and [regression](regression-and-conformance-reporting.md). No auto-fix, Git mutation or deployment by default.
