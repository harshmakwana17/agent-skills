# Safe refactoring and rollback

Use approved scope and existing Git workflow. Git & GitHub owns repository mutations; do not create branches, stage, commit, push, merge, release or deploy automatically. Preserve unrelated work, including staged and untracked files. Do not run destructive cleanup commands as a recovery mechanism.

## Checkpoints
- Record base revision, status, affected paths and existing user changes. Choose a safe workspace or isolated fixture with authorization; don't stash or switch a dirty worktree without consent.
- Define rollback per batch before changes: identify agent-owned edits and compatibility assumptions. Prefer small mechanical changes with reviewable diffs. If files contain concurrent user edits, do not blindly restore entire files; reconcile the affected hunks or stop for user direction.
- Capture baseline tests and known failures. State what can be verified with available tools and what requires additional permissions. Avoid live operations, external paid calls and destructive tests.
- Execute only approved paths; stop if contract or scope changes. After each batch, run targeted checks and inspect diff. If regression appears, isolate it, retain evidence and either safely undo owned edits within scope or ask for a revised plan. Don't expand into unrelated fixes.

## Recovery decision table
| Situation | Action |
| --- | --- |
| Compile/import failure after move | inspect mapping and fix within approved batch or undo owned move |
| UI or contract differs | stop next batch; compare evidence and restore behavior |
| User edits overlap | preserve user edits; report conflict, avoid file-wide restore |
| Dependency change unexpected | stop and inspect manifest/lock diff; do not upgrade blindly |
| Live data/schema change required | separate migration and recovery plan; no execution without approval |
| Tests unavailable | label unverified, defer risky removal, propose authorized test path |

## Final handoff
List approved scope, actual changed paths, before/after evidence, unchanged known defects, unexpected changes (if any), pending tests, residual risk and recovery instructions. Update affected docs in canonical locations only when authorized. State repository actions separately; no claim of committed/published/deployed unless confirmed. If rollback needs a destructive action or production restore, obtain separate authorization; do not promise that rollback is lossless without evidence.
