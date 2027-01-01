# Git Workflow

> CoreKit Templates · Reusable worksheet - not an approved project document. Instantiate at the mapped project path, replace prompts with evidence-based content, and retain only relevant guidance. Do not mark READY or APPROVED solely because this file exists.

## Document control
- Baseline entry: 47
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
Branches, commits, reviews, authorization and rollback policies.

## Repository and branch policy
[Verified repo, default branch, protection settings, branch naming and authorized roles.]
## Change workflow
[Inspect status/diff; preserve unrelated changes; use focused branches where appropriate; review and tests before commit.]
## Commit and approval policy
| Action | Required authorization | Evidence / check | Stop condition |
| --- | --- | --- | --- |
| commit / push / merge / deploy | explicit user approval for the action | [reference] | absent approval / scope mismatch |
## Revert and recovery
[Checkpoint, safe revert strategy, conflict handling and recovery; no destructive reset or force push without explicit separate authorization.]

## Open decisions and blockers
| DEC / question ID | Missing decision or evidence | Owner | Blocking phase / impact | Next action |
| --- | --- | --- | --- | --- |
| [ID] | [TBD - pending approval, or verified none] | [role] | [impact] | [action] |

## Readiness checks
- [ ] No implied Git authorization; preserves existing changes; recovery and review steps defined.
- [ ] Project-specific information is populated; blocking unknowns resolved; N/A reasons recorded.
- [ ] Related canonical documents agree; no secrets or invented evidence.
- [ ] README index and relevant requirement/decision/task links are current.

## Revision history
| Revision | Actual change | Source / DEC / CR ID | Approval reference |
| --- | --- | --- | --- |
| [revision] | [change] | [source] | [actual evidence or none] |
