# Discovery and deployment scope

## Establish the release contract
Identify project, owner, team/account ID, repository, base/head SHA, working tree, provider, runtime, build command/output, region, environments, public domains, existing release process and target. Inspect repository rules and actual platform links with read-only access. Map each environment to database, storage, auth callback, email, payment and webhook endpoints; record names/IDs, not secrets. Identify real traffic and whether synthetic checks are permitted. Ask only missing material facts; do not infer environment from URL alone.

## Boundary checklist
- Operations authorized: inspection, build, config changes, installs, commit, push, PR, merge, preview, staging, production, migration, DNS, recovery; list individually.
- Trigger map: Git branches, scheduled jobs, deploy hooks, connected services, manual promotion and downstream automation. A permitted Git action is insufficient when it implicitly deploys to an unapproved environment.
- Existing constraints: feature/design/SEO preservation, uptime and data objectives, owner budget, compliance, region, tenant isolation, plan limitations, change window, support contacts.
- Baseline: live revision, current health, routing, known defects, provider outages, backup and restore evidence, rollback candidates. Distinguish observation from assumption.

## Decision gate
Proceed with read-only scope if credentials or tooling missing; mark affected checks BLOCKED. For mutations require exact target, revision, approved plan and known downstream effects. A changed target or material risk requires renewed approval. Do not create infrastructure just to discover it. Report decision record and scope exclusions using the release contract template.
