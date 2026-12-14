# Git and regression analysis

Inspect repository identity, worktree, branch, HEAD, staged/unstaged/untracked state and relevant history without altering user work. Use Git & GitHub skill for action-specific permissions. Compare known good and bad revisions and ensure fixtures, dependency versions and environment comparable. Inspect diff and callers, not just recent commit message. A blame record identifies a line's history, not a person to blame.

## Read-only examples
```bash
git status --short --branch
git log -10 --oneline
git diff --stat
git diff --cached --stat
git show --stat <reviewed-commit>
```
Replace placeholders with verified refs only. Do not execute unknown historical scripts or fetch private remotes without authorization.

## Isolated bisect
Use only with a reliable good/bad predicate, verified revisions, authorized clean disposable checkout/worktree and bounded budget. Worktree creation, checkout and bisect change local state; obtain authorization. Ensure historical code cannot access real credentials or services. Use synthetic fixtures and pinned dependencies. Mark untestable revisions as skipped; don't label a build failure as the target bug unless it is the target. Inspect first bad candidate and reproduce mechanism; bisect can be misleading with non-monotonic/flaky bugs or merge histories. End the bisect in the isolated worktree and verify original worktree untouched. Do not reset or stash user's work to make bisect easier.

## Recovery
Propose minimal forward fix or reviewed revert; consider database/schema, API and deployment compatibility. Do not rewrite history, delete branches, force push, reset, clean or restore user files as generic fixes. Commit/push/PR/merge/deploy each require separate scope. Record base/head, regression range, known good evidence, first bad candidate, confidence and remaining risks. See [git bisect](https://git-scm.com/docs/git-bisect).
