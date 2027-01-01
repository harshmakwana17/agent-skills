# Deployment Plan

> CoreKit Templates · Reusable worksheet - not an approved project document. Instantiate at the mapped project path, replace prompts with evidence-based content, and retain only relevant guidance. Do not mark READY or APPROVED solely because this file exists.

## Document control
- Baseline entry: 58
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
Environments, deployment, verification, rollback and authorization.

## Environment topology
| Environment | Provider / target | Branch / artifact | Access / secret source | Purpose | Status |
| --- | --- | --- | --- | --- | --- |
| [dev/staging/prod] | [verified target] | [ref] | [role/source only] | [purpose] | [state] |
## Deployment and migration sequence
[Build, checks, backups, migrations, deployment procedure and separate explicit authorization; commands verified before use.]
## Verification and rollback
[Health/smoke checks, monitoring, rollback threshold, safe restore procedure and owner.]
## Release evidence
[Actual version, environment, timestamp, executed steps, results and incident record; initially not deployed unless verified.]

## Open decisions and blockers
| DEC / question ID | Missing decision or evidence | Owner | Blocking phase / impact | Next action |
| --- | --- | --- | --- | --- |
| [ID] | [TBD - pending approval, or verified none] | [role] | [impact] | [action] |

## Readiness checks
- [ ] No deployment implied by this document; safe rollback and target verification required.
- [ ] Project-specific information is populated; blocking unknowns resolved; N/A reasons recorded.
- [ ] Related canonical documents agree; no secrets or invented evidence.
- [ ] README index and relevant requirement/decision/task links are current.

## Revision history
| Revision | Actual change | Source / DEC / CR ID | Approval reference |
| --- | --- | --- | --- |
| [revision] | [change] | [source] | [actual evidence or none] |
