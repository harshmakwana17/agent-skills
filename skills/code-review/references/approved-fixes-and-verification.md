# Approved fixes and verification

## Remediation plan
Group findings by shared root cause and dependency order, prioritize high-impact confirmed defects and investigate high-risk uncertainty. Propose minimal compatible correction, affected paths/docs/consumers, preserved behavior, tests, migration/rollback if needed, assumptions, risk and exclusions. Keep suggestions optional. Ask for explicit approval of exact fix IDs and scope; read-only review is not implementation authority.

If requirements, architecture, visual design, API, schema, security, provider or other material behavior changes, revise affected canonical draft documents and obtain approval of revision and implementation plan first. Preserve user edits and unrelated features. Use existing decision register and project state; no new duplicate documentation system. No destructive commands, dependency installs, production changes, Git commit/push/merge or external review publication without applicable authorization.

## Execute only approved scope
Before edits confirm current revision and working state; if stale approval or conflict, stop affected changes and report. Route to relevant specialist, implement smallest fix and preserve approved contracts. Do not suppress warnings, remove tests, disable RLS/security, change requirements or replace UI to make issue disappear. If new defect discovered outside scope, record it and seek separate authorization. No opportunistic refactor.

## Verify and close
Run targeted tests plus affected regression matrix using actual approved local/sandbox environment. Compare baseline where needed. Inspect final diff for unexpected files and changes, verify UI/animation behavior, permissions, persistence, API contracts and migration safety as applicable. Record before/after evidence and actual PASS/FAIL/BLOCKED/NOT RUN/N/A; if blocked, leave finding unverified, not resolved. Confirm owner-defined acceptance before declaring complete.

Update authorized actual-state docs (TASKS, PROGRESS, TESTING, KNOWN-ISSUES, BUGS, CHANGELOG, PROJECT-STATE and MEMORY as applicable). Do not alter approved requirements to match a failing implementation. Deliver exact changed paths, fix IDs, remaining risks, unavailable checks and next approval. No commit or release without separate permission.
