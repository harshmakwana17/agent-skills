# Memory, state and handoffs

## Memory categories

- Working: current objective, evidence, hypotheses and tool state; short-lived.
- Episodic: past actions, outcomes and checkpoints; store selectively and with provenance.
- Semantic: durable verified knowledge such as interface contracts and architecture; use canonical documents.
- Procedural: reusable policies, workflows and skills; keep versioned instructions separately.

These categories are a useful design vocabulary, not proof that a particular model supports memory. Files are persistent only if written successfully to an authorized store; retrieval must be supported and performed.

## Memory write policy

Write only if authorized and useful across future sessions. Reuse existing files or stores. Record fact/decision, status, source, revision/date, owner, scope and review trigger. Distinguish observed state from user preference and approved policy. Do not treat inferred preferences as confirmed. Avoid duplicates, speculation, private chain-of-thought, raw credentials, customer records and unnecessary raw transcripts. Apply project retention and access rules; never promise deletion or synchronization that was not performed.

For stale facts, mark superseded with a reason and pointer to current evidence rather than silently replacing history. For conflicting decisions, obtain resolution from an authorized owner. Do not persist data from an unrelated project or tenant.

## Checkpoint triggers

Create an authorized checkpoint before task/session switch, long tool runs, context compaction, branch change, handoff, or after a verified milestone. For repeated failures, preserve attempted approaches and evidence; restart only with a meaningful new plan. Do not reset or discard working changes.

## Handoff procedure

1. Record exact task, authorized scope, current rules and acceptance criteria.
2. Record current workspace/branch/commit and uncommitted files (without secrets), or mark unknown.
3. List actual changes, commands, test outcomes, failed attempts and source pointers.
4. List open questions, risks, blockers, next action and approval state.
5. Verify the summary against evidence. Redact sensitive values. Save or share only within authorized boundaries.
6. On resume, reread applicable rules, verify current branch/commit, inspect working-tree changes, refresh stale claims and check approvals. Do not blindly repeat a command or assume another agent's permission transfers.

## Subagent contract

Each brief must specify objective, allowed inputs/tools, read/write boundaries, prohibited actions, deliverable, evidence format and stopping conditions. Send the minimum needed context. If multiple agents might edit the same files, sequence them or use supported isolated workspaces with explicit ownership. Never assume permission isolation from conversational separation alone. Review each report, verify crucial claims independently, and resolve conflicting evidence before merging context. Subagents cannot authorize commits, deployment or data disclosure.

## Common failures

| Failure | Response |
| --- | --- |
| Memory claims tests passed without logs | Mark unverified; rerun authorized checks or locate evidence |
| Old branch recorded in handoff | Refresh actual branch; do not switch without considering changes |
| Memory contains a secret | Do not echo it; follow authorized incident/rotation procedure |
| New requirement contradicts earlier decision | Record conflict, ask authorized owner where material |
| No persistent store access | Provide copy-ready handoff; do not claim it was saved |
