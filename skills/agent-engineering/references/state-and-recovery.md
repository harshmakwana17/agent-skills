# Run state, budgets and recovery

## Run record

Maintain a minimal run record where the host supports persistence. Separate immutable run identity and original task from mutable execution state. Use a version or compare-and-swap mechanism to prevent stale writes. Keep evidence pointers and operation IDs rather than full sensitive transcripts. Example fields: run_id, task_id, target environment, task contract version, state, current node, completed nodes, pending operations, observed outcomes, authorization status, budget used, checkpoint version, error class, next safe action. Do not store raw tokens or hidden reasoning.

## Budget policy

Set limits in advance based on the task and platform. The following is a synthetic example for a small local read-only audit, not a recommended universal default:

| Budget | Example |
| --- | --- |
| Agent iterations | 8 |
| Tool calls | 20 |
| Concurrent workers | 2 |
| Delegation depth | 1 |
| Transient read retries per call | 2 |
| Wall-clock deadline | 120 seconds |
| Write actions | 0 |

For paid API systems set a separate monetary ceiling, token allowance and rate limits using verified provider pricing and usage. Enforce atomically before parallel calls; reserve expected usage and reconcile actual usage. Unknown usage is not zero. A user-approved scope change may require a fresh budget; an agent must not extend its own limits. Stop on repeated no progress even before the formal limit. Report the best verified partial result.

## Checkpoint and resume

Checkpoint before consequential writes, approval pauses, context compaction, handoffs and terminal events. Record intent before a write and result after it. On resume verify task identity, current permissions, target identity, code/config version, external state, pending operations and remaining budget. If any material parameter changes, invalidate stale approval and reassess. Never resume an old write merely because the last stored state says RUNNING.

## Idempotency and retries

Use a stable operation identifier per logical side effect. The server should deduplicate and reject mismatched parameters for the same identifier. For transient read errors apply bounded exponential backoff with jitter and honor provider retry hints. For a timed-out write first query operation status or authoritative resource state. Retry only if safe and still authorized. If outcome cannot be reconciled, stop and report the uncertain side effect. A network failure is not proof that a write failed.

| Failure | Recovery |
| --- | --- |
| Model output violates schema | Reject; bounded repair or safe fallback |
| Tool not available | Supported alternative within scope, otherwise blocked |
| No progress / repeated same call | Stop, inspect evidence, propose next action |
| Worker crash | Preserve partial work; reassign only within remaining budget |
| State version conflict | Refresh; reconcile; do not overwrite concurrent changes |
| Approval expired or revoked | Stop affected operation; request renewed authorization if appropriate |
| Cancellation | Stop scheduling, cancel supported in-flight work, reconcile side effects |

Distributed workflows may need compensating actions rather than atomic rollback. Never promise rollback when not guaranteed. Compensation requires its own permission, preconditions and verification. Prefer reversible operations, backups and isolated environments. Test crash-after-write-before-checkpoint with synthetic fixtures before relying on automated recovery.

## Long-running tasks

Only use actual supported job runners, durable storage or scheduling services. Do not promise continued execution after the session ends unless a real mechanism is configured and authorized. A checkpoint or handoff summary is not a background job. Expose cancellation, progress and terminal status to the operator where supported.
