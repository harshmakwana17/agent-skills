# Scoped commits and code review

## Before staging
Inspect `git diff`, `git diff --cached`, untracked file list, and actual new file contents within scope. Review binary/generated assets, lockfiles, migration dependencies, licensing and mode changes. Tests must be real; record command, target SHA or working state, exit status and failing cases. Review scripts before running when trust is uncertain. Do not run a formatter across unrelated files.

| Finding | Response |
|---|---|
| User changes already staged | Stop; do not commit or unstage them implicitly |
| Mixed changes in one file | Show proposed hunk boundary; get approval or isolate |
| Secret detected | Stop, redact, use security playbook |
| Failed tests | Report; fix within approved scope or request decision |
| Untracked files | Identify ownership; include only explicitly approved files |

Prepare title/body, paths/hunks, exclusions, HEAD, test evidence and risk. Approval must bind to exact reviewed content. After staging, compare the actual index with approved scope. `git add -- path/to/file` is an example only for a completely approved file. Use explicit paths, not broad add/commit flags. `git diff --cached --check` detects some whitespace errors, not functional correctness. A staging or hook change invalidates the review if material. Do not bypass hooks. Preserve existing index contents.

## Commit convention
Use `type(scope): summary`; body describes rationale and compatibility. `feat` functionality; `fix` bug; `docs` documentation; `refactor` behavior-preserving structure; `perf` measured improvements; `test` tests; `style` formatting-only; `build`, `ci`, `chore` as appropriate. For adopted Conventional Commits, `!` or `BREAKING CHANGE:` records incompatibility. Follow established scope vocabulary and actual author/signing rules. Do not fabricate sign-off or coauthor.

## After commit / before push
Verify SHA and tree, compare committed paths to reviewed index, inspect remaining status. A local commit is not a remote write. For push approval, inspect outgoing commits relative to destination and expected remote HEAD, checks, CI triggers, permissions and secrets. Exact example after approval: `git push origin <reviewed-source-ref>:refs/heads/<approved-feature-branch>` (replace placeholders; do not run literally). No `--force`, `--all` or auto-follow-tags. Verify remote SHA or tool result; if network timeout leaves outcome uncertain, inspect remote before retry. Report partial outcomes and any triggered deployment separately.
