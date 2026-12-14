# Branches, worktrees and ref safety

## Branch choice
| Strategy | When suitable | Risk |
|---|---|---|
| Protected default + short branches | Small teams, frequent delivery | Must review each merge |
| Develop + release branches | Planned releases, multiple streams | Drift and duplicate merge work |
| Maintenance/hotfix branches | Supported historical releases | Cherry-pick and compatibility complexity |

Confirm actual base SHA, branch naming, protection and whether branch exists locally or remotely. Do not assume `main` is current. Verify `git branch -vv`, `git worktree list --porcelain`, `git status --short --branch`; if permitted fetch the exact remote first. Local ahead/behind data may be stale. An authorized fetch is not authorization to integrate. Use approved merge/rebase only after inspecting divergence. No automatic pull.

## Isolation workflow
- Capture status including staged and untracked changes and expected HEAD. Do not save a raw secret-bearing diff into docs. If the same file contains user edits, preserve them; coordinate precise hunks or stop.
- Prefer a new approved branch from confirmed SHA; a new worktree is useful for parallel tasks where current branch has dirty changes. Example command after approval: `git worktree add -b feat/example ../project-example <approved-base-sha>`. This creates a branch and directory; placeholders are not executable as shown. Check target does not already exist or contain valuable files; avoid inside tracked root.
- Each agent owns disjoint scope; worktrees isolate files/index, not shared refs. Coordinate branch and tag writes. Do not force checkout a branch already active elsewhere. No cleanup until status and ownership verified, user authorizes removal, and important changes preserved.
- For authorized branch switch, verify before/after HEAD and worktree, never discard changes to make switch work. For detached HEAD, propose branch to preserve desired commits; no auto-reset.

## Ref update review
Check exact local source SHA, remote fetch and push URL (redacted), expected remote destination and actual target branch. A push from a feature branch can still target main through a refspec. Block bulk pushes, wildcard refspecs, mirror, all-tags and branch deletion unless specifically authorized. Inspect outgoing history for unrelated commits and secrets. A non-fast-forward rejection is a signal to fetch and review, not to force.

## Cross-platform
Use Git version-compatible commands and quoted paths. Machine-readable `-z` output requires a parser preserving NUL delimiters; do not split arbitrary filenames on whitespace. Git Bash and PowerShell differ in quoting/encoding. Do not change global autocrlf, filesystem case rules or executable bits without review. Check line endings and mode-only diffs. Document how to reproduce approved operations.
