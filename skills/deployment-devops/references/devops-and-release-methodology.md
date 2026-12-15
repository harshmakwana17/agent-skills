# DevOps and release methodology

## Sequence
1. Inspect existing delivery system and incident history, baseline service health and approved requirements. Prefer existing platform over migration.
2. Define immutable release candidate, dependencies, build provenance, migration/feature flag order, tests, rollout, rollback and ownership. Identify blockers before action; schedule material changes within owner-approved window.
3. Validate candidate locally and in isolated environment with reproducible build, authorized tests and scoped credentials. Review difference between preview and production. Record actual evidence with environment and time.
4. Verify approval immediately before each mutation; check revision and target drift, concurrent deploys and existing auto-triggers. Do not create gates or workflows without approval. Stop if gates fail or recovery no longer feasible.
5. Release in controlled steps, observe agreed gates, verify real production version and behavior, document. Preserve failed artifacts/logs safely. Do not retry indefinitely; diagnose before retry and cap attempts in plan.

## Gate table
| Gate | Required evidence |
| --- | --- |
| Candidate | SHA, lockfile, artifact ID/digest, build/runtime versions |
| Safety | target/account, authorization, secret/data isolation |
| Quality | relevant build/test/security/SEO/visual checks |
| Recovery | compatible rollback ID, restore proof, RPO/RTO |
| Release | owner-approved window and stop conditions |
| Post-release | version, smoke results, telemetry, unresolved issues |

No green build equals deployment success. A blocked critical gate means NO GO; a noncritical exception must have owner, rationale and follow-up. A documented risk acceptance does not permit security bypass. Record exact approved scope and avoid unrelated cleanup.
