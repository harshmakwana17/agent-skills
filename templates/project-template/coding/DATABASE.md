# Database Design

> CoreKit Templates · Reusable worksheet - not an approved project document. Instantiate at the mapped project path, replace prompts with evidence-based content, and retain only relevant guidance. Do not mark READY or APPROVED solely because this file exists.

## Document control
- Baseline entry: 51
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
Schema, relationships, access policies, migrations and backups.

## Data model and ownership
[Storage choice and rationale, entities, relationships, tenant boundaries, retention and data classification.]
## Schema register
| Entity/table | Field/type | Constraints/defaults | Index/relationship | Access policy | REQ ID |
| --- | --- | --- | --- | --- | --- |
| [entity] | [field/type] | [rules] | [index/FK] | [rule] | [ID] |
## Consistency and migrations
[Transactions, invariants, versioned migrations, compatibility, synthetic seed data and rollback/forward recovery.]
## Backups and security
[Encryption, least privilege, backup/restore testing and deletion policy. Never use production data for unauthorized testing.]

## Open decisions and blockers
| DEC / question ID | Missing decision or evidence | Owner | Blocking phase / impact | Next action |
| --- | --- | --- | --- | --- |
| [ID] | [TBD - pending approval, or verified none] | [role] | [impact] | [action] |

## Readiness checks
- [ ] Schema and APIs consistent; access and retention policies explicit; migration and recovery risks addressed.
- [ ] Project-specific information is populated; blocking unknowns resolved; N/A reasons recorded.
- [ ] Related canonical documents agree; no secrets or invented evidence.
- [ ] README index and relevant requirement/decision/task links are current.

## Revision history
| Revision | Actual change | Source / DEC / CR ID | Approval reference |
| --- | --- | --- | --- |
| [revision] | [change] | [source] | [actual evidence or none] |
