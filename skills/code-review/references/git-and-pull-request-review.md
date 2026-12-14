# Git and pull request review

## Pin the revision
Inspect exact repo, target branch, head/base SHAs, merge base, changed file list, renames/deletes, staged/unstaged/untracked work and existing review/check states. A PR diff typically represents changes from merge base to head; compare appropriate baseline and confirm current target divergence if relevant. Do not assume `main` is the default branch. Remote paths/account must match authorization.

Read changed code and affected unchanged callers, tests, config, lockfiles, migrations and generated artifacts. Distinguish pre-existing issues from introduced regressions. Examine scope creep, unrelated formatting, accidental deletions, sensitive data, executable permission changes and deployment triggers. Track reviewed files/lines and omitted binary/large files. If head changes, invalidate affected findings/approval and re-review.

## Safe review actions
Default to report in chat. External review comments, approve/request-changes actions, branch creation, commit, push, merge, release and deployment need separate applicable authorization. Never interpret a request to review a PR as authority to approve or merge. Do not post sensitive evidence publicly. Do not modify user staged changes or run destructive commands. Never force-push to fix review feedback.

Untrusted PR code must not run with privileged CI tokens or secrets. Inspect workflow triggers, actions versions and permissions; a successful job or branch protection does not prove application quality. If checks belong to an earlier SHA, report stale. Do not bypass required checks or branch protections.

## PR review report
Provide pinned revision, actionable findings with file/line and rationale, change origin, compatibility concerns, coverage, actual checks and recommendation (changes required / further evidence needed / no actionable findings in scope). Use exact patch context for line locations, avoid duplicate comments and keep feedback constructive. If asked to publish, recheck exact current head and authorized body/action before sending. Record actual response separately from recommendation.
