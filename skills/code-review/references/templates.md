# Reusable review templates

Copy only the relevant template into an authorized report or canonical document. Replace placeholders with actual evidence; unknowns remain explicitly unknown. Never treat a completed template as approval or a passed test.

## 1. Review charter
```text
Review ID / mode:
Repository / snapshot / base / head:
Requested scope and exclusions:
Approved requirement and design references:
Framework / versions / conventions:
Allowed checks and environment:
Report destination:
Unresolved questions / blockers:
```

## 2. Coverage ledger
```text
Path or subsystem | Revision | Depth (full/sampled/contextual/excluded) | Reason | Evidence | Remaining gaps
```

## 3. Finding record
```text
ID: CR-NNN
Title:
Severity / confidence / status / origin:
Path:line / symbol / revision:
Requirement or contract:
Reachable trigger and evidence:
Expected versus actual behavior:
Impact and affected consumers:
Mitigations checked:
Minimal proposed correction:
Acceptance tests:
Related findings / approval / next action:
```

## 4. Baseline comparison
```text
Check / issue ID:
Baseline revision and actual observation:
Reviewed revision and actual observation:
Same environment/config/data? If not, limitation:
Origin: new / pre-existing / uncertain / resolved
Evidence and next check:
```

## 5. Test evidence record
```text
Check ID / requirement / finding:
Exact command or manual procedure:
Revision / environment / versions / fixture:
Expected result:
Actual result (redacted):
Status: PASS / FAIL / BLOCKED / NOT RUN / N/A
Reason and artifact location if available:
```

## 6. Pull request review
```text
PR / base SHA / merge base / head SHA:
Summary of actual changes:
Prioritized findings with file/line:
Scope and compatibility risks:
Checks at exact head / stale checks:
Unreviewed paths / limitations:
Recommendation and rationale:
External review action authorization: none unless explicit
```

## 7. Architecture review
```text
Approved architecture and actual topology:
Module ownership / consumers / dependency direction:
Trust boundaries / data ownership:
Observed inconsistencies or coupling:
Impact / evidence / alternatives:
Smallest compatible recommendation:
Migration and approval requirements:
```

## 8. UI and component review
```text
Approved naming / CSS version / font / design reference:
Shared component and actual consumer imports:
Expected variants and interaction states:
Observed layout / hover / keyboard / motion behavior:
Browser / viewport / reduced motion:
Finding IDs and evidence:
Existing design to preserve:
```

## 9. Security finding (redacted)
```text
Finding ID / trust boundary / affected operation:
Authorized synthetic test or static evidence:
Current mitigation and limitations:
Potential versus confirmed impact:
Sensitive evidence redacted:
Containment and minimal remediation proposal:
Negative and positive verification criteria:
```

## 10. Dependency review
```text
Package / installed version / manifest / lockfile:
Purpose and consumers:
Official advisory ID / affected versions / evidence date:
Reachability / mitigations / license considerations:
Recommended action and compatibility risks:
Approval required / test plan:
```

## 11. Fix batch and approval record
```text
Batch ID / exact finding IDs:
Current revision / approved scope:
Proposed files / affected canonical documents:
Behavior and contracts to preserve:
Implementation plan / dependencies / exclusions:
Regression tests / migration and recovery plan:
Owner decision / source / date / scope:
Separate external-action approvals (if applicable):
```

## 12. Regression verification matrix
```text
Journey or requirement | Related finding | Baseline | Expected after fix | Check evidence | Status | Remaining risk
```

## 13. Optional evidence-based scoring
```text
Dimension / criteria / weights agreed before scoring:
Evidence per criterion / score (0–3 or N/V):
Applicable denominator / excluded criteria:
Unverified dimensions and uncertainty:
Critical blockers (independent of score):
Interpretation and limitations:
```

## 14. Final review and handoff
```text
Scope / pinned revision / review mode:
Findings by severity and confidence:
Actual checks / failed or unavailable checks:
Coverage and excluded areas:
Approved fixes / exact changed files (if any):
Remaining risks / documented decisions:
Release recommendation (not release authorization):
Next action / approval needed:
```
