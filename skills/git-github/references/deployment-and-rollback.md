# Deployment authorization and rollback

Git changes and deployment are distinct but connected. Inspect GitHub Actions, webhooks, hosting dashboard integration and environment mappings before every relevant push/merge/tag. If unable to determine whether action triggers production, stop and ask for evidence/authorization. A preview branch may still run paid resources or use shared databases.

## Environment matrix
Record branch/ref trigger, provider/project, preview/staging/production, build command, approved environment variable names, database target, required reviews, permissions and smoke tests. Use no actual secrets. Confirm separate environment resources and avoid production data in tests.

## Release gate
Require approved code/revision and tested artifact, deploy target, migration compatibility, backup/restore plan, traffic impact, monitoring and rollback decision owner. Review schema expansion/backfill/contract separately with database skill; no destructive operation without verified recoverability and separate authorization. Push/merge that triggers deployment requires authorization for downstream environment. Do not authorize a deployment simply because code review passed.

After authorized deployment verify provider deployment ID, source SHA/artifact, target domain, status and actual safe smoke tests. Distinguish queued/building/ready/failed/unknown. Do not call deployment successful from a push exit code. Report if provider data unavailable. Avoid retrying unknown operations blindly.

## Rollback options
- Revert source via reviewed new commit and authorized deployment; verify forward/backward compatibility.
- Redeploy known-good artifact if supported and approved; ensure current schema/config compatible.
- Forward fix when state cannot be reversed safely. Coordinate provider events and data recovery rather than blanket database restore.

Define rollback triggers, decision owner, RTO/RPO if applicable, monitoring and verification. Git revert cannot undo processed payment, email, deleted record, migrated data or infra drift. Do not reset production database or rewrite shared main to roll back. Preserve incident evidence and update actual DEPLOY, CHANGELOG, PROGRESS and TESTING records.
