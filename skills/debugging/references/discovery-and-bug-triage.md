# Discovery and bug triage

## Intake
Inspect the issue, source, approved requirements and existing bug records before questioning. Identify whether the user wants diagnosis, a fix plan, an already approved patch or verification. Record scope and permission boundaries. Ask only missing material details: what was expected, what actually occurred, exact steps, frequency, last good state, affected role, route, revision, browser/device, runtime, dependencies, local/staging/production and whether real side effects are involved. Offer options if the expected behavior is ambiguous. Do not demand full project documentation just to inspect a bug.

## Prioritization
- P0: credible severe data loss, critical exposure or widespread outage; alert promptly and offer safe mitigation options.
- P1: major core journey, privacy, payment or availability impact.
- P2: limited reproducible functionality, UX or performance defect.
- P3: minor issue; P4: optional suggestion, not a verified defect.
Separate severity from confidence and reproducibility. Record affected population as measured, estimated or unknown. Link duplicate reports to a shared cause only when supported. Do not treat every console warning as a blocking bug.

## Intake decisions
A design mismatch needs an approved design baseline; a feature request needs updated requirements, not a bug label. If credentials, browser or server logs are missing, report what can be safely inferred and specify the smallest next evidence needed. Never request a raw production database, unredacted HAR or actual token. For production triage use authorized read-only telemetry. If a defect threatens irreversible side effects, recommend pausing the affected operation; do not change live settings without authorization.

## Exit
Stable BUG ID, expected/actual, evidence, severity, confidence, environment, reproduction status, authorized actions, questions, next step. Use the bug intake template in [templates.md](templates.md).
