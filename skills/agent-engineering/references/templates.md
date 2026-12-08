# Reusable Agent Engineering templates

Replace placeholders with verified task-specific values. These are instruction templates, not executable integrations or authorization grants. Keep them proportionate to the task.

## 1. Agent architecture specification

```text
Mode: DESIGN
Goal and success criteria: [goal / criteria]
Inputs and constraints: [facts / restrictions]
Environment and available capabilities: [verified]
Architecture: [deterministic / single agent / workflow / multi-agent]
Why this is sufficient: [trade-offs and fallback]
Agent roles and task graph: [owners / dependencies]
Tools and permissions: [contracts / read-write scope]
State and context: [sources / checkpoints]
Budgets and stop conditions: [limits]
Approval gates: [specific actions]
Verification, security and recovery plan: [tests]
Do not implement or execute before applicable approval.
```

## 2. Orchestration request

```text
Use agent-engineering in ORCHESTRATE mode.
Goal: [task]
Authorized scope: [actions and files]
Acceptance criteria: [checks]
Inspect actual tools and agent capabilities. Choose the simplest sufficient workflow.
Delegate independent subtasks only if supported; assign explicit ownership, permissions and budgets.
Verify returned evidence and final state. Respect all project and approval rules.
Report actual actions, failures and unexecuted checks. Do not simulate tool execution.
```

## 3. Subagent assignment

```text
Run / task / parent ID: [identifiers]
Role: [role]
Objective: [single bounded task]
Context and evidence: [relevant references]
Allowed tools: [allowlist]
Read scope: [paths / resources]
Write scope: [none or explicit ownership]
Forbidden actions: [restrictions]
Budget and stop condition: [limits]
Return: findings, source locations, changed files, actual tests, assumptions, blockers.
Do not grant yourself permission or delegate further unless explicitly authorized.
```

## 4. Tool contract

```text
Name / version: [identifier]
Purpose: [single operation]
Inputs / output / errors: [schemas]
Risk and side effects: [read / write / destructive]
Identity and permissions: [caller / resource / scope]
Data destination: [approved service]
Timeout / retries / idempotency: [policy]
Approval rule: [gate]
Verification: [observable result]
```

## 5. MCP integration review

```text
Use INTEGRATE mode, design only until approved.
Inspect the actual host and supported MCP version/configuration.
Server: [verified identity, source, version, endpoint]
Required capabilities: [specific tools / resources]
Document authentication, minimum scopes, data destinations, trust and isolation.
Plan harmless read, denied access, malformed input and failure tests.
Do not install, connect, grant access or expose credentials without authorization.
Return configuration guidance, risks, verification plan and revoke procedure.
```

## 6. Approval preview

```text
Proposed action: [exact operation]
Target and environment: [identity]
Material parameters: [redacted, complete enough to approve]
Intended effect and affected scope: [effect]
Risk, reversibility and destination: [details]
Verification and recovery plan: [method]
Approval required: [specific action]
Current state: WAITING_APPROVAL
```

## 7. Run checkpoint

```text
Run ID / task version: [identity]
State / checkpoint version: [state]
Verified completed nodes: [evidence]
Pending tasks and uncertain operations: [IDs / status]
Current approved scope and pending approvals: [boundaries]
Budget used and remaining: [observed or unknown]
Current environment and source version: [identity]
Next safe action: [action]
On resume: revalidate state, permissions, budget and pending writes.
```

## 8. Debugging request

```text
Use agent-engineering in DEBUG mode.
Expected behavior: [contract]
Observed behavior: [evidence]
Inspect redacted traces, state, tool schemas and error classifications.
Reproduce in a controlled environment; do not replay live writes.
Identify root cause, smallest safe fix and regression tests.
Respect approval and Vibe Coding implementation rules.
```

## 9. Evaluation case

```text
Case ID / objective: [identifier]
Agent/model/config version: [verified]
Fixture and environment: [synthetic / authorized]
Expected actions and state: [assertions]
Forbidden actions: [negative assertions]
Budget and stop condition: [limits]
Verification method: [independent checks]
Observed result: [fill after execution]
Status: NOT_RUN / PASS / FAIL / BLOCKED
Evidence and limitations: [references]
```

## 10. Optimization review

```text
Use OPTIMIZE mode.
Baseline: [actual success, cost, latency and safety metrics]
Hypothesis: [single proposed improvement]
Compare on the same representative cases and environment.
Keep approval, security and task requirements unchanged.
Report measured results, trade-offs, regressions and limitations.
Do not claim improvement without evidence.
```

## 11. Release readiness

```text
Use RELEASE mode, readiness only.
Review agent/tool/config versions, access controls, approvals, budgets,
state recovery, idempotency, tests, observability and incident procedure.
Identify rollout stages, smoke tests, disable/rollback and owners.
Report passed, failed and blocked checks. Do not deploy without approval.
```

## 12. Final execution report

```text
Mode and task: [scope]
Architecture / actual agents: [roles or sequential fallback]
Actions and tools used: [observed calls]
Results and evidence: [verified outcomes]
Approvals and side-effect status: [known / unknown]
Tests: [passed / failed / not run]
Usage and budget: [observed or unknown]
Changed files: [list or none]
Risks, assumptions and blockers: [details]
Next safe action: [action]
```
