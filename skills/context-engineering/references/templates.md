# Reusable templates

Use placeholders; omit non-applicable fields for small tasks. Do not populate unknown facts with guesses or store secrets. These templates are instructions or records, not authorization to execute.

## 1. Context discovery prompt

```text
Use context-engineering in DISCOVER mode.
Goal: [goal]. Workspace: [path/identifier].
Inspect applicable instructions, current project state and relevant sources only.
Identify canonical documentation, key files, constraints, approvals, conflicts and gaps.
Provide source pointers and a minimal context-loading plan.
Read-only. Do not modify files, execute the target task, commit or deploy.
```

## 2. Task context packet

```markdown
# Context Packet — [task]
- Objective / deliverable:
- Authorized scope / exclusions:
- Workspace, branch, revision:
- Applicable rules and approvals:
- Verified facts (source path/section/revision):
- Relevant files, dependencies and evidence:
- Assumptions and unknowns:
- Conflicts / blockers:
- Tools available and access limits:
- Acceptance criteria / verification plan:
- Context budget (measured or estimated):
- Next safe action:
```

## 3. Source registry

```markdown
| ID | Source / location | Scope | Owner / authority | Revision / date | Trust | Access / status |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | [path/section] | [scope] | [owner] | [revision] | [classification] | [status] |
```

## 4. Context audit prompt

```text
Use context-engineering in AUDIT mode.
Inspect context sources for stale information, conflicting approved rules,
missing evidence, duplication, unsafe data and excessive context.
For every finding show source location, evidence, impact and smallest safe correction.
Do not edit files. Label unknowns and unexecuted checks.
```

## 5. Decision record

```markdown
# Decision [ID] — [title]
- Status: proposed / approved / superseded
- Date / owner:
- Problem and scope:
- Decision and rationale:
- Alternatives and trade-offs:
- Approval evidence:
- Source references:
- Review trigger / supersedes:
```

## 6. Durable memory entry

```markdown
- ID:
- Category: semantic / episodic / procedural
- Fact or decision:
- Status: confirmed / proposed / superseded / unknown
- Scope and owner:
- Source and revision:
- Last verified / review trigger:
- Supersedes (if applicable):
```

## 7. Compaction prompt

```text
Use context-engineering in COMPACT mode.
Summarize the current task while retaining exact constraints, approved decisions,
source paths, branch/commit, actual changes, failed attempts, test outcomes,
blockers and next action. Separate facts from assumptions.
Remove duplicated and unrelated text, not source files or evidence.
Do not claim tests or approvals that are not supported.
```

## 8. Handoff checkpoint

```markdown
# Handoff — [task]
- Goal and scope:
- Current workspace / branch / commit:
- Dirty files and ownership:
- Rules and approved decisions:
- Completed work with evidence:
- Commands / actual test results:
- Failed approaches:
- Missing context / risks / blockers:
- Pending approval:
- Next safe action:
- Sources to reread on resume:
```

## 9. Resume prompt

```text
Use context-engineering in DISCOVER and ASSEMBLE modes.
Read the provided handoff and applicable current instructions.
Verify workspace, branch, revision, changes, decisions and test evidence.
Identify stale or conflicting claims before continuing.
Do not assume previous authorization transfers to new actions.
```

## 10. Subagent brief

```markdown
# Bounded Agent Assignment
- Objective:
- Input files and trusted rules:
- Allowed tools / actions:
- Read and write boundaries:
- Prohibited actions:
- Expected deliverable / evidence format:
- Stop conditions and approval gates:
- Return summary, sources, limitations and unresolved issues.
```

## 11. RAG design prompt

```text
Use context-engineering in RETRIEVAL mode.
Design retrieval for [corpus] and [user queries].
Define source authority, tenant/ACL boundaries, freshness, chunking, search,
reranking, evidence attribution, abstention, privacy and evaluation.
Compare simple lexical retrieval against more complex alternatives.
Design only; do not index private data or modify production systems.
```

## 12. Evaluation report

```markdown
# Context Evaluation
- Scenario / rubric / dataset revision:
- Model and settings (if known):
- Baseline and candidate:
| Check | PASS / FAIL / NOT RUN / BLOCKED | Evidence |
| --- | --- | --- |
| Required constraints retained | [status] | [source] |
| Claims supported and fresh | [status] | [source] |
| Unauthorized access rejected | [status] | [source] |
| Token / latency / cost measurement | [status] | [measurement or estimate] |
- Limitations / failures:
- Recommended next action:
```
