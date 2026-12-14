# Safe Git recovery

First stop new writes. Identify repository/worktree, HEAD, operation state, tracked/index/untracked changes, collaborators and remote status. Explain the loss risk and preferred non-destructive alternative. Never overwrite files during diagnosis.

| Situation | Preferred proposal | Caveat |
|---|---|---|
| Shared bad commit | Forward fix or revert | Revert is a new commit; conflicts possible |
| Unwanted staged hunk | Scoped index correction | Preserve other staged work; approve |
| Lost local commit | Inspect reflog, create recovery branch | Reflog may expire; branch creation needs approval |
| Accidental file deletion | Recover from known commit/backup to safe location | Do not overwrite newer edits |
| Interrupted merge/rebase | Inspect operation and decide continue/abort | Preserve pre-existing work |
| Remote divergence | Fetch and inspect both histories | No automatic force push |

`git reset --hard` can discard tracked changes; `git clean -fd` removes untracked files/directories; `-x` includes ignored files; broad restore discards work; `git branch -D` may remove unmerged references. Never run these to solve routine failures. A dry run or reflog is not a backup. A patch may omit staged distinctions, binary/untracked/ignored data. Verify backup and restoration of all affected data without copying secrets to insecure destinations.

For exceptional approved history rewrite: identify exact old/new SHA, impacted refs and collaborators; backup required refs safely; coordinate remote owners; check policy; require separately approved exact expected-remote lease and ref. `--force-with-lease` without explicit expected value can be weakened by background fetch. Never rewrite protected history via bypass. Do not rely on lease to preserve unreviewed local work. After approved action verify remote and local states; coordinate collaborators instead of recommending broad reset.

If secret incident is involved, follow security reference first. Git history removal cannot invalidate leaked credentials or erase all forks/caches. For production rollback use deployment reference; Git revert cannot reverse external side effects.
