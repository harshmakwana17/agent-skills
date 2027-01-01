# Code Review Command Reference

> CoreKit Templates · Reusable worksheet - not an approved project document. Instantiate at the mapped project path, replace prompts with evidence-based content, and retain only relevant guidance. Inactive agent configuration: do not copy into a live discovery path until host support, scope and activation are verified and authorized.

## Document control
- Baseline entry: 65
- Project: [project name]
- Document revision: [draft revision]
- Readiness: TBD
- Approval status: DRAFT
- Responsible role: [role]
- Last updated: [actual date]
- Source / authority: [verified source or owner feedback]
- Approval evidence: None - record only actual approval of the relevant baseline/plan or change.
- Applicability: [applicable / N/A with reason and trigger for reconsideration]

## Purpose
Code review, diff inspection and evidence-based findings.

## Activation and scope
[Actual host support, authorized diff/base and allowed read-only checks.]
## Inputs
[Git diff, approved task/REQ IDs, conventions, security and testing rules.]
## Procedure
1. Inspect branch, dirty files and changed code; distinguish user changes.
2. Review correctness, regression, access control, maintainability and test coverage.
3. Verify findings against actual code and approved scope; classify severity.
4. Return findings and checks not run. Do not fix, commit or merge without approval.
## Output contract
[File/line, severity, impact, evidence, proposed fix and test.]

## Open decisions and blockers
| DEC / question ID | Missing decision or evidence | Owner | Blocking phase / impact | Next action |
| --- | --- | --- | --- | --- |
| [ID] | [TBD - pending approval, or verified none] | [role] | [impact] | [action] |

## Readiness checks
- [ ] Findings evidence-based; read-only default; no invented file references.
- [ ] Project-specific information is populated; blocking unknowns resolved; N/A reasons recorded.
- [ ] Related canonical documents agree; no secrets or invented evidence.
- [ ] README index and relevant requirement/decision/task links are current.

## Revision history
| Revision | Actual change | Source / DEC / CR ID | Approval reference |
| --- | --- | --- | --- |
| [revision] | [change] | [source] | [actual evidence or none] |
