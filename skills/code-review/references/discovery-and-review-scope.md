# Discovery and review scope

## Review charter
- Identify the requested review type and scope: paths, modules, PR number or full repository, base/head, expected outcome, relevant requirements and explicitly excluded areas.
- Read AGENTS.md and canonical project docs as applicable. Identify approved framework, language, CSS technology, naming system, UI behavior, database engine, identity provider, deployment and test tooling from actual files. Record differences between installed and documented versions. Don't ask already answered questions.
- Ask only material unanswered questions: what changed, desired behavior, accepted compatibility, affected consumers, test environment, whether local checks may run, and whether the owner wants a report artifact. If missing, proceed with useful static inspection and clearly mark uncertainty. Do not invent approval.
- Establish risk-sensitive scope: authentication, tenant data, money, migrations, privileged integrations, release configuration, external consumers and high-traffic pages. Prioritize these, but don't pretend they were reviewed if inaccessible.

## Capture baseline safely
Use read-only operations where available, such as `git status --short`, `git rev-parse HEAD`, `git diff --stat`, `git diff`, `git diff --cached`, `git log -n 5` and explicit path inspection. Remote URLs may contain credentials; redact before display. For an authorized PR read exact head/base, merge base, changed files including renames/deletes, CI evidence and relevant unchanged callers. Remote access does not imply publish rights.

If no Git context, record snapshot timestamp and hashes when possible. Distinguish untracked and user-edited files from the proposed change. Never stash, reset, switch branch or clean to make review easier. Do not run a checkout of untrusted PR code with privileged credentials.

## Coverage ledger
Record each path or subsystem, revision, review depth (full, sampled, contextual, excluded), reason, checks and evidence. Review all lines in the agreed diff when feasible; sample large generated/binary artifacts only with disclosed limits. Follow dependencies beyond the diff when needed to validate a finding. Do not label a subset a full audit. A full review can be incomplete: identify remaining areas and highest-risk gaps.

## Stop conditions
Missing files, ambiguous ownership, inaccessible environment or stale revision may block a specific finding or test, not necessarily all review. Stop before executing unknown scripts or modifying any state. Resolve actual requirement conflicts with the owner before approving a behavior change. A read-only review is permitted before documentation readiness; implementation is not.
