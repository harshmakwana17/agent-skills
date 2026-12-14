# Repository and CI trust boundaries

## Read-only review
Confirm owner/repository, accessible refs, revision and permitted settings inspection. Review collaborators/roles, branch protections/rulesets, default branch, required reviews, code owners, secret scanning/push protection, dependency alerts and access to environments; distinguish plan/permissions limitations and actual enabled state. Inspect workflow triggers, token permissions, untrusted PR inputs, checkout of untrusted code, runner trust, cache/artifact boundaries, secrets and deployment permissions. Review pinned third-party actions and least privilege; avoid executing untrusted scripts.

Assess exposure in approved staged/worktree/history scope using redacted local findings. A private repository is not a secret manager. A client-side Git hook can reduce mistakes but cannot replace server-side protection. Do not treat absence of a workflow as permission to add one. Do not post sensitive findings into public PRs or issues.

## Controls
Recommend scoped tokens, review requirements, protected release environments and safe PR handling where supported. Never grant broad write permissions or expose secrets to untrusted contributions just to make builds pass. Record actual current settings and proposed change separately; do not enable security features, alter collaborators, branch protection, hooks, CI, billing or repository visibility without specific approval.

## Verification and Git safety
Check exact diff, current branch, uncommitted user changes, requested files and approval scope. Use Git & GitHub skill for separate commit, push, PR, merge and deployment approvals. No direct main writes, force pushes, history rewriting or secret-bearing artifacts. Report unavailable settings as not verified; do not claim branch protection or scanner checks without actual evidence.
