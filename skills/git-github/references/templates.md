# Reusable Git and GitHub templates

These twelve worksheets are examples, not additional required project files. Place populated records in the existing canonical documentation or approved PR/release draft. Replace placeholders with verified facts; leave unresolved items TBD and mark blockers. Never record a hypothetical approval as actual. Never include secrets or raw private transcripts.

## T01 — Repository discovery (GIT-WORKFLOW / DECISIONS)
```text
Repository root / owner / name:
Local Git version / approved tool:
Default branch / protected refs / rules evidence:
Remote fetch and push identity (redacted):
Visibility / authorized account:
Branch / merge / commit / signing policy:
CI and hosting triggers:
Missing decision IDs / blockers:
```

## T02 — Preflight and workspace ownership (PROJECT-STATE)
```text
Task / approved doc and plan revision:
Worktree / current branch / HEAD:
Ongoing Git operation:
Existing staged / unstaged / untracked work:
Agent-owned scope / overlapping changes:
Remote evidence timestamp / freshness:
Isolation or stop decision:
```

## T03 — Branch or worktree proposal (GIT-WORKFLOW)
```text
Purpose / task ID:
Base branch and verified SHA:
Proposed branch / worktree path:
Existing refs or directories checked:
Affected hooks / shared-ref risks:
Preservation and cleanup plan:
Authorization needed / actual reference:
```

## T04 — Scoped commit review (TASKS / PROGRESS)
```text
Repo / branch / current HEAD:
Approved paths or hunks:
Excluded paths / existing staged work:
Reviewed content snapshot identifier:
Test commands / exit status / not run:
Secret scan scope and results (redacted):
Title:
Body: rationale, compatibility, evidence
Requested action: stage/commit exact scope
Actual approval reference or pending:
```

## T05 — Push review (GIT-WORKFLOW / PROJECT-STATE)
```text
Repository / remote / redacted push destination:
Source SHA / exact remote ref:
Expected destination SHA / outgoing commits:
Protection and secret scan status:
CI / hosting triggers and environment:
Proposed non-force ref update:
Push authorization / production authorization if applicable:
Observed remote result / unknown or partial outcomes:
```

## T06 — Pull request draft
```markdown
## Scope
- Requirement/task:
- Base/head and reviewed SHA:
- What changed and why:
- Excluded scope:

## Verification
- Actual tests and results:
- Not run / reason:

## Risk and compatibility
- Security/data/UI/dependencies:
- Migration and rollback:
- Screenshots (only if available and approved):

## Review
- Required reviewers/checks:
- Unresolved findings:
```

## T07 — Merge authorization (DECISIONS)
```text
PR / repo / head SHA / base:
Current required checks / reviews / rules:
Approved merge strategy / queue behavior:
Conflict and trigger status:
Production authorization where applicable:
Merge approval evidence / scope:
Observed result SHA / branch cleanup not authorized by merge alone:
```

## T08 — Recovery or conflict plan (GIT-WORKFLOW / KNOWN-ISSUES)
```text
Operation / failure / impacted refs and paths:
Working/index/untracked ownership:
Known-good SHA or backup / restore verification:
Non-destructive alternative:
Expected loss or history impact:
Exact proposed steps / stop conditions:
Separate approvals:
Verification and residual risk:
```

## T09 — Security incident record (SECURITY)
```text
Incident ID / redacted secret type and location:
Affected commits/artifacts / access scope:
Operations stopped:
Owner notification / provider rotation or revocation status:
Active source remediation / affected history assessment:
Approved cleanup actions:
Verification / residual exposure:
```

## T10 — CI and protection proposal (GIT-WORKFLOW / SECURITY)
```text
Target repo/plan/permissions and protected refs:
Hook scope / existing hooks / shared Git dir:
Workflow events / unique check names / commands:
Runner trust / token permissions / action pin verification:
Secret and artifact policy / external cost:
Server rules / bypass actors / review requirements:
Isolated tests / observed results:
Config diff and opt-in authorization:
```

## T11 — Release candidate (CHANGELOG / DEPLOY)
```text
Current version / proposed version / compatibility rationale:
Candidate SHA / test evidence / open blockers:
Release notes and migration instructions:
Artifact / actual checksum:
Tag and publication actions / approvals:
Deployment trigger/environment and approval:
Rollback and known issues:
Observed tag/release/deploy identifiers:
```

## T12 — Action handoff and authorization ledger (PROJECT-STATE / DECISIONS)
| Action | Exact target / revision | Approval evidence | Actual status | Verification |
|---|---|---|---|---|
| Implementation | TBD | None | Pending | Not run |
| Stage / commit | TBD | None | Pending | Not run |
| Push | TBD | None | Pending | Not run |
| PR mutation / merge | TBD | None | Pending | Not run |
| Tag / release | TBD | None | Pending | Not run |
| Deploy / production changes | TBD | None | Pending | Not run |

Update only after real authorization and observation. A status entry cannot grant authorization. Preserve sanitized evidence references, not private chat or credentials.
