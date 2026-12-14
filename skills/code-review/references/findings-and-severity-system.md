# Findings and severity system

## Severity rubric
| Level | Impact-based definition | Example |
| --- | --- | --- |
| P0 | Critical, imminent or systemic catastrophic impact; immediate containment needed | confirmed broad private-data exposure or destructive operation with systemic loss |
| P1 | High, material broken core functionality, security or financial impact | demonstrable cross-tenant record access or failed core checkout |
| P2 | Medium, meaningful bounded impact or verified maintainability/performance problem | repeatable slow interaction or failure of secondary workflow |
| P3 | Low, minor verified problem with limited impact | misleading local name causing maintenance confusion |
| P4 | Suggestion, non-blocking optional improvement | alternative architecture without proven defect |

Severity depends on reachability, impact, likelihood, exposure, environment and mitigations. Do not conflate confidence and severity. Potentially critical but unverified risks require explicit investigation, not false certainty. P0/P1 confirmed blockers should be surfaced promptly. Owner may accept residual risk after informed review; do not hide high-risk uncertainty with aggregate scores.

## Finding schema
ID `CR-001`; title; severity; confidence High/Medium/Low; status Confirmed/Suspected/Not verified/Invalidated/Resolved; origin New/Pre-existing/Uncertain; path and lines (if known); revision; requirement/contract; evidence; reachable trigger; expected/actual; user/business/security impact; affected consumers; mitigation checked; minimal recommendation; alternatives if relevant; acceptance tests; related findings; approval/status. Redact secrets. If no exact line is available use symbol/path and disclose.

## Example
CR-001 P1, High confidence, Confirmed, New (illustrative): protected project read accepts a workspace ID but never verifies membership; cite route and data-access path and compare baseline. Impact: unauthorized read of other tenants' records. Recommendation: use approved shared membership policy and constrain query. Verify authorized owner and denied unrelated user with synthetic workspaces; verify response does not disclose existence if policy requires. No code change performed during review.

## Optional scoring
Default to findings and coverage, not numeric scores. If requested, define dimensions, weights, and evidence-based criteria before assigning values. Example per dimension: 0 = verified severe unmet criterion, 1 = material gap, 2 = partial, 3 = meets reviewed criteria; unknown = N/V. List all criteria and evidence, denominator and unverified dimensions; avoid mixing non-applicable criteria or inventing precision. Do not allow a high score to override a blocker. No claim of security/compliance certification.
