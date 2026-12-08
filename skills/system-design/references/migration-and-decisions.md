# Architecture evolution and decision records
## Architecture Decision Record
Record title, status (proposed/accepted/superseded), date, owner, decision context, requirements, options, evidence, trade-offs, selected choice, implications, reversibility and revisit triggers. Do not mark accepted without approval. Supersede rather than erase approved historical decisions.
## Incremental migration
Inventory consumers, data ownership, APIs, jobs, permissions and current metrics. Identify compatibility contracts and migration risks. Prefer small reversible slices over big-bang rewrites. For database change consider expand → migrate/backfill → verify → contract, with compatibility across deployed versions. Validate constraints, counts and invariants, avoid logging private data. Plan idempotent backfills, throttling and recovery. Do not delete legacy data or routes until approved and verified.
## Rollout and rollback
Record baseline, canary cohort, feature flag, metrics, stop conditions and ownership. Test backward compatibility and data recovery. A binary rollback may be unsafe after irreversible schema changes; specify roll-forward and restoration alternatives. Require explicit sign-off before production cutover. Preserve existing UI, auth, data and approved behavior unless scope authorizes change.
## Handoff
Map architecture decisions to requirements and implementation tasks. Provide dependency ordering, acceptance criteria, test plan, unresolved risks and evidence. Update authorized documents and hand off to Vibe Coding for implementation after approval. Do not treat an architectural proposal as permission to code.
