# Authoritative references

Use official documentation appropriate to installed Git/CLI and repository plan; verify features before implementation. Sources checked during creation where relevant; no runtime claim.

- [Git documentation](https://git-scm.com/docs) — command semantics and version selection.
- [Git worktree](https://git-scm.com/docs/git-worktree) — linked worktrees and branch ownership.
- [Git push](https://git-scm.com/docs/git-push) — refspecs, push rejection and lease semantics.
- [Git reset](https://git-scm.com/docs/git-reset) — index and working-tree effects.
- [Git hooks](https://git-scm.com/docs/githooks) — hook input and client behavior.
- [GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) — available protection rules.
- [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) — token scope, trust boundaries and action pinning.
- [Secure pull_request_target](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target) — privileged workflow risks.
- [Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection) — secret detection controls.
- [Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) — revoke/rotate and history cleanup considerations.
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) — commit convention.
- [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) — compatibility-based versions.

Project approval and documentation rules are owner-specific engineering policy, not features of Git or GitHub. Local hooks and server controls are complementary. No external service connection is required to read this skill.
