# Reusable orchestration records

Adapt these records to the project. They are templates, not evidence or actual approvals. Replace placeholders with verified project-specific information. Keep canonical docs and approval history; do not store secrets. Full per-document templates for all 76 entries are a separate library deliverable, not included here.

## Project state — additional PROJECT-STATE.md

```markdown
# Project State
- Project: [name and root]
- Current mode: DISCOVERY
- Baseline revision: [draft revision]
- Plan revision: [draft revision]
- Documentation readiness: NOT READY
- Approval: NOT REQUESTED
- Approval evidence: None
- Approved scope: None
- Development allowed: No (policy status, not a runtime lock)
- Release authorization: Not granted
- Current tasks: [IDs and links]
- Blockers: [actual blockers]
- Next action: [bounded next step]
- Last verified Git state: [observed branch/head/status or unavailable]
```

## Draft PRD starter
```markdown
# Product Requirements
- Revision / status: [draft]
- Owner / authority: [actual owner]
## Goals and non-goals
## Audience and use cases
## Functional requirements (REQ IDs)
## Non-functional requirements (NFR IDs)
## MVP and deferred scope
## Constraints and dependencies
## Acceptance criteria
## Open questions and proposed decisions
## Approval and revision history
```

## Feedback checkpoint
- Feedback ID and date (if known):
- Owner's requested outcome:
- Previously documented behavior:
- Affected canonical document paths / IDs:
- Revised draft and dependent updates:
- Outstanding questions:
- Approval impact:
- Code changes: None during refinement.

## Documentation inventory row
`ID | Canonical name | Actual path(s) | READY/TBD/N/A/BLOCKED | Revision | Evidence/reason | Blocking phase`

Use one row per baseline ID and additional rows for page/component docs. Summarize counts without treating the count as readiness.

## Approval request
```text
Baseline revision: [exact revision]
Implementation plan revision: [exact revision]
Baseline entries accounted for: [actual count]/76
Blocking issues: [list or verified none]
Future-only TBDs / N/A rationale: [list]
Approved scope requested: [specific phase/task IDs]
Acceptance criteria and risks: [summary and links]
No application code has been written during planning.
Please explicitly approve this baseline and implementation plan,
or tell me which requirements to revise.
```

Record approval only after the actual user response; include scope, revision, source reference and exclusions. Do not mark approved just because this template exists.

## Change request
`CR-ID | draft/approved/rejected/deferred | current baseline | requested outcome | impacted REQ/DES/DEC IDs | docs and code impact | migration/risk | proposed revision | tests | explicit approval evidence | implementation scope | actual result`

## Approved implementation task packet
```text
Task: [TASK-ID and purpose]
Mode: IMPLEMENT
Approved baseline / plan: [revisions and evidence]
Requirements and tests: [IDs and paths]
Allowed files / operations: [boundaries]
Prohibited changes: [explicit exclusions]
Relevant skills: [actually available]
Acceptance criteria: [measurable]
Stop conditions: [risk, scope growth, missing evidence]
Report: actual diff, test results, blockers, state updates.
```

## Verification report
`Requirement ID | Expected behavior | Observed result | Test/command/evidence | PASS/FAIL/NOT RUN | Blocker/next step`

## Shared project rule starter (authorized only)
```markdown
# Project workflow
Use project-orchestrator and relevant available skills. Read the current project documentation index, approved baseline and PROJECT-STATE.md before implementing. For a new project, complete the mandatory Vibe Coding 76-entry baseline and applicable page/component documents before coding. During discussion, update draft docs from owner feedback. Never begin application implementation before explicit baseline and plan approval. For material feature, design or architecture changes, approve affected documentation first. Preserve user changes, existing features, security and Git constraints. Verify actual results against approved acceptance criteria. Record actual progress. Never commit, push, merge or deploy without authorization.
```

## Resume/handoff summary
Project/root; current stage; baseline/plan/approval scope; branch/head and dirty files; completed tasks; outstanding tasks; verified results; failed attempts; known issues; open decisions; relevant files; next bounded action. Exclude secrets and unrelated private data. Verify state again on resume.
