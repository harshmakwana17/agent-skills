# Discovery and repository setup

Read the main skill's approval boundaries first. Git availability is not GitHub authentication; authentication is not permission to perform mutations. Inspect the local root, actual default branch and remotes before choosing a workflow.

## Decision worksheet
| Topic | Ask if missing | Evidence |
|---|---|---|
| Identity | New or existing repo? Which owner and name? | root, remote, authenticated account |
| Visibility | Private/public/internal where supported? | actual owner decision and plan |
| Branches | Default, protected, feature or release branches? | local refs and remote rules |
| Commit | Convention, signing and identity? | config and approved workflow |
| Review | Merge/squash/rebase; required reviewers? | server settings |
| Automation | Which checks, hooks and deployment triggers? | explicit opt-in, actual config |
| Release | Version scheme, tag format, environments? | release policy |

Use canonical DECISIONS and GIT-WORKFLOW. Existing repo conventions beat proposed defaults. If owner is unsure, present GitHub Flow as a simple default; release branches can support simultaneous maintenance but add merge complexity. Never invent repository identity.

## Setup plan
1. Inspect root, nested repositories, submodules and ignored files. For an empty repo, note unborn HEAD. For existing source without Git, audit secrets and ownership before proposing init.
2. Confirm authorization to initialize/clone, directory, default branch, remote owner, visibility and initial staged paths. A clone writes files, may run checkout-related filters and makes network requests. Inspect trust and choose a safe isolated directory. No untrusted scripts or dependency install without scope.
3. Use existing approved credential helper, GitHub CLI or available connector. Do not paste a token into a remote URL, command transcript, or document. Verify account/repo without exposing secrets; do not change global identity. For multiple accounts, diagnose effective credential/helper/SSH identity and repo-specific author settings separately.
4. Propose only necessary `.gitignore`, `.gitattributes`, README, contributing instructions, templates and `.env.example`; preserve current config. Check tracked files separately from ignore patterns. A private repository is not a secrets vault.
5. If linking remote with history, inspect it before deciding integration; never force-push an initial local commit over a remote README. Initial commit and push remain separately authorized. Verify local and remote branch mapping after each approved action.

## Stop conditions
Unknown account, ambiguous path, unexpected remote URL, unsafe directory warning, missing write permission, existing work overlap, incomplete docs or unclear push/deploy trigger: report blocker. Never disable safe-directory checks globally or change repository ownership to evade a warning. Use actual permission and platform evidence. No MCP required.
