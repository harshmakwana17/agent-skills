# System Architecture

> CoreKit Templates · Reusable worksheet - not an approved project document. Instantiate at the mapped project path, replace prompts with evidence-based content, and retain only relevant guidance. Do not mark READY or APPROVED solely because this file exists.

## Document control
- Baseline entry: 10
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
System boundaries, stack, modules, data flow and trade-offs.

## System context and boundaries
[Actors, external services, trust boundaries, existing vs proposed system. Add a diagram only when meaningful.]
## Technology stack and trade-offs
| Layer | Selected/proposed technology | Alternatives | Rationale | DEC ID / evidence |
| --- | --- | --- | --- | --- |
| [layer] | [choice] | [alternatives] | [reason] | [link] |
## Modules and responsibilities
| Module | Responsibility | Interface | Dependencies | Data ownership |
| --- | --- | --- | --- | --- |
| [module] | [purpose] | [contract] | [deps] | [owner] |
## Data and request flows
[Describe critical sequences, failure paths, authentication and authorization boundaries; link API/DATABASE/CMS.]
## Deployment topology and quality attributes
[Environments, availability, capacity assumptions, rendering strategy, performance, security and monitoring.]
## Architecture decisions and migration
[DEC IDs, compatibility, risks, alternatives, phased migration and rollback.]

## Open decisions and blockers
| DEC / question ID | Missing decision or evidence | Owner | Blocking phase / impact | Next action |
| --- | --- | --- | --- | --- |
| [ID] | [TBD - pending approval, or verified none] | [role] | [impact] | [action] |

## Readiness checks
- [ ] Architecture supports REQ/NFRs; trade-offs justified; no invented installed stack; interfaces and boundaries clear.
- [ ] Project-specific information is populated; blocking unknowns resolved; N/A reasons recorded.
- [ ] Related canonical documents agree; no secrets or invented evidence.
- [ ] README index and relevant requirement/decision/task links are current.

## Revision history
| Revision | Actual change | Source / DEC / CR ID | Approval reference |
| --- | --- | --- | --- |
| [revision] | [change] | [source] | [actual evidence or none] |
