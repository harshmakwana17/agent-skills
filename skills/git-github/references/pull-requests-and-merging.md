# Pull requests, code review and merges

## PR preparation
Confirm repository, base/head, SHA, merge base, permissions and rules. Inspect both actual PR diff and outgoing history; check CI results on reviewed revision, not an old green run. Provide accurate title and body: scope, requirement IDs, excluded work, evidence, limitations, schema/ENV impacts, screenshots if available and approved, risk, migration and rollback. Draft PR is still a remote action. Do not create, edit, comment, close or approve a PR without authorization.

## Review and conflict handling
Review behavior against approved specs, negative paths, concurrency, identity/authorization, secrets, accessibility and performance where relevant. Cite file and line evidence; separate blockers from suggestions. Reviewer independence matters: agent approval is not a required human review. If checks or reviews missing, record pending state, not ready to merge.

For conflicts, identify merge/rebase/cherry-pick/revert; inspect status and three-way versions (`git ls-files -u` where available). Understand why both changes exist. During rebase, ours/theirs labels can be reversed from intuitive feature-branch expectations. Resolve semantic intent, inspect final diff, scan conflict markers, run targeted and regression tests. Preserve staged and untracked user work. Abort/continue only with applicable approval; abort does not guarantee restoration of all pre-operation uncommitted changes. Never use blanket ours/theirs or reset hard.

## Merge gate
| Strategy | Meaning |
|---|---|
| Merge commit | Retains branch history and merge topology |
| Squash | One new combined commit on base |
| Rebase merge | Replays commits with new identities |

Follow approved policy and server-supported options. Recheck head/base, required checks, reviewers, conflict status, merge queue and production triggers. Obtain merge approval for current revision. Do not bypass failed checks or enable auto-merge. If merge queue changes test candidate, follow server result and re-review where required. After merge verify server state and actual merge/result SHA. Keep branch unless separately authorized to delete. No automatic deploy claim: inspect provider separately.
