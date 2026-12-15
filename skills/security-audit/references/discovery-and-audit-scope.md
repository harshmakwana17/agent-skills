# Scope, authorization and intake

## Intake and authorization
Record requestor, accountable owner, target repository/revision, approved asset IDs, environments, roles, data classification, test window, tools and allowed operations. Record permission source, expiry, explicit exclusions, request/concurrency budget, stop conditions and incident contact. Check whether cloud/vendor terms and separate tenant consent apply. A public URL is not authorization. Do not ask for credentials in chat; use approved scoped test access if available.

Ask only unresolved material questions: Is this code-only or active verification? Which routes, workers, databases, storage, integrations and AI tools are in scope? Which roles and tenant fixtures exist? What data must never leave the environment? What is the release decision? What tests are forbidden? Who may accept residual risk? Record stable decision IDs and blockers in DECISIONS.md.

## Preflight
Inspect project instructions and existing changes without staging or modifying them. Record commit, build mode, platform/SDK versions, environment, existing security policies, scanner availability and baseline evidence. Review scripts before execution. Identify automatic emails, payments, migrations, remote endpoints and privileged credentials. If a command may mutate or contact an unapproved service, do not run it.

## Scope contract
Use [templates.md](templates.md) for scope and coverage records. Classify each asset as reviewed, excluded (owner-approved reason), blocked or not reviewed. Read-only work may proceed while active testing is blocked. Separate permission for local scan, remote passive checks, sandbox control tests and remediation. Never infer scope expansion from redirects or discovered links.

## Verification
A synthetic role/tenant matrix must be available before permission tests. Stop on real records, unexpected writes, instability, budget exhaustion or unclear authorization. Report what was actually inspected and what requires another approved step.
