# Orchestration, subagents and multi-agent coordination

## Work decomposition

Create task nodes with ID, owner, prerequisites, acceptance criteria, read scope, write scope, tools, budget, output contract and completion state. Use a DAG for ordinary dependencies. Detect cycles; feedback loops must have explicit bounds and progress tests. Schedule only ready nodes. If an upstream node fails, block dependent nodes unless an approved fallback satisfies their prerequisites.

Choose between a supervisor (central decisions), router (select specialist), sequential handoff (responsibility transfer), fan-out/fan-in (independent parallel work), or an evaluator loop. Use a shared coordinator for final decisions unless another tested protocol is required. Avoid agents delegating indefinitely to each other.

## Subagent brief

- Run ID, task ID and parent ID.
- Specific objective and acceptance criteria.
- Relevant source paths, excerpts, versions and facts; separate untrusted inputs.
- Explicit permitted tools and read/write targets; everything else is out of scope.
- Budget, deadline, recursion limit, stop conditions and approval restrictions.
- Output contract: findings, evidence, changes, tests, assumptions, blockers, next action.

Never include credentials or unnecessary personal information. Child permissions are a subset of the parent's authorized scope, not a way to elevate access. A role name such as security reviewer grants no additional authority.

## Concurrency and shared state

| Work type | Default |
| --- | --- |
| Independent read-only research | Parallel if budget and privacy allow |
| Independent test shards | Parallel if test data and environment are isolated |
| Same file or shared mutable database | Sequential, or explicit ownership and conflict control |
| Dependent tasks | Run after verified prerequisite |
| Production/external writes | Serialize when required; use explicit approval and idempotency |

For coding workers use verified separate worktrees/branches when available and authorized, or assign non-overlapping files. Do not claim worktree isolation unless verified. Inspect dirty state before assigning writes; preserve user changes. Never auto-merge conflicting patches or commit worker changes without the required permission. Integration owner reviews all changes and tests the combined output.

## Handoff and aggregation

A handoff transfers only the necessary task state, evidence and approved boundaries; receiving agent revalidates target and state. Do not transfer secrets or hidden reasoning. Require a structured worker response and independently check key facts. When results disagree, inspect source evidence, version and environment; reproduce tests where possible. A majority vote does not establish truth. Mark unresolved disagreements explicitly.

If a worker fails, record reason, partial result and any uncertain side effects. Retry or reassign only within remaining budget and authorization. Cancel siblings when necessary using supported mechanisms; cancellation does not undo completed writes. If actual subagents are unavailable, use sequential analysis and disclose the fallback.

## Anti-patterns

Do not spawn a specialist for every trivial task; create parallel agents editing the same file; allow workers to approve their own actions; give each worker the entire private repository by default; allow unlimited recursive delegation; trust a worker's test claim without evidence; or call sequential role-play a true multi-agent run.
