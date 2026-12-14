# Optional hooks and protected branches

This file is design guidance only. No executable hook, installer, global configuration or server mutation is included. Existing automation stays untouched until owner explicitly approves a scoped implementation.

## Local controls
Pre-commit can inspect staged changes; commit-msg can validate approved format; pre-push can inspect outgoing ref updates. Local hooks may be absent or bypassed; they do not govern other machines, direct API writes or server merges. Do not bypass them or mistake them for server enforcement.

Before proposing installation inspect `core.hooksPath` and its config origin, `git rev-parse --git-common-dir`, existing hook files, OS, shell and worktrees. Preserve other hooks and project policies; never replace a pre-commit hook when adding pre-push. Plan repository-local configuration, absolute resolved hooks directory where required for linked worktrees, executable mode and LF line endings. Document restoration and removal. No global change. Install only when approved.

## Pre-push guard design
Read each Git-provided stdin record (local ref, local object ID, remote ref, remote object ID). Compare remote destination against exact protected full refs, e.g. `refs/heads/main` only if that is approved policy. Reject the entire push if ANY prohibited destination appears, irrespective of local branch, refspec, deletion sentinel, update kind or mixed multi-ref input. Do not hardcode object hash length to 40 if hash format may differ. Fail closed for malformed relevant input according to approved guard policy. Never infer safety from `git branch --show-current`. Do not send secret contents to logs. No bypass flag instructions.

## Test plan (not executed)
Use temporary disposable repositories and synthetic commits. Cases: normal feature push allowed; main target denied; feature:main denied; main deletion denied; non-fast-forward main denied; mixed allowed/protected push wholly rejected; similarly named `main-feature` unaffected; branch switch/worktree shares intended hook; existing pre-commit still active; malformed input fails as designed. Confirm remote refs unchanged on denied push. Test approved Windows and other target environments separately. Never test on production.

## Server enforcement
Propose protected branch/rulesets, restrict direct pushes/force/deletion, require independent PR reviews and current required checks, restrict bypass roles and apply environment approvals when supported. Verify available features/plan, effective matching patterns and settings. Do not bypass via admin, alternative token or API. Local main guard may be stricter than server rules; authorized PR merge remains distinct from a local direct push. No live settings change without review and approval.
