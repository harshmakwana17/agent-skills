# Agent architecture and patterns

## Architecture decision guide

| Pattern | When to use | Main control |
| --- | --- | --- |
| Deterministic function | Known transformation, validation or business rule | Unit tests and typed interfaces |
| Single LLM call | Classification, extraction, simple drafting | Output schema and validation |
| Sequential workflow / prompt chaining | Known stages with intermediate contracts | Gate each stage; fail early |
| Router | Different categories need different tools or policies | Validate route; default safe route |
| Parallel workers | Independent research, reviews or test shards | Isolate work; bounded fan-out and aggregation |
| Orchestrator-workers | Decomposition depends on evidence | Supervisor assigns and verifies tasks |
| Evaluator-optimizer | Clear rubric and measurable iterative gains | Independent checks and iteration cap |
| Single adaptive agent | Next tool/action is uncertain | Bounded observe-act loop |
| Human-in-the-loop | High-impact action or ambiguity | Scoped approval with revalidation |

Use the minimum architecture that meets the target. A known series of steps should not require autonomous planning. Avoid multi-agent orchestration for simple bugs or tasks where every step depends on the preceding result. Establish a single-agent baseline before claiming multi-agent gains.

## Components and contracts

- Model adapter: version, supported tool calls and structured output, request timeout, error mapping and usage reporting.
- Agent definition: purpose, allowed actions, instructions, context references, result contract, risk and budget.
- Tool registry: names, versions, input/output schemas, risk classification and execution permissions.
- Runner: state machine, validation, approval gates, retries, cancellation, budget enforcement and tracing.
- State store: run/task identity, checkpoint version, minimal evidence pointers, approval and side-effect status.
- Evaluation: fixtures, golden cases, policy assertions, regression baselines and independently verified metrics.

Keep orchestration control outside model text. A structured model response proposes a next action; the runner validates and executes it. Invalid output must not become a shell command or unauthorized write.

## Design state transitions

| State | Allowed next state |
| --- | --- |
| PLANNING | RUNNING, WAITING_APPROVAL, BLOCKED, CANCELLED |
| RUNNING | WAITING_APPROVAL, SUCCEEDED, BLOCKED, FAILED, CANCELLED |
| WAITING_APPROVAL | RUNNING after revalidation, BLOCKED, CANCELLED |
| BLOCKED | Resume only after resolution and fresh checks, or cancel |
| SUCCEEDED / FAILED / CANCELLED | Terminal for that run; a retry is a linked new run or explicit controlled resume |

Track unfinished child tasks and pending writes separately. An approval is not evidence that an action has been performed. A tool success message is not necessarily proof of an external business outcome.

## Framework selection

Compare native SDKs, custom control flow and orchestration frameworks against the actual requirements: model/tool support, language, typed schemas, permissions, persistence, resumability, cancellation, observability, cost and maintenance. Verify official version-specific docs before selecting dependencies. Examples of options to research include OpenAI Agents SDK, Google ADK, LangGraph and platform-native coding agent facilities. No framework is required by this skill. Do not imply these products have identical features or interoperable configurations. A lightweight application may only need a typed tool registry and a bounded loop.

## Example: coding workflow (illustrative)

1. Main agent reads project rules and plans a feature; user approves as required.
2. A read-only architecture reviewer identifies dependencies and risks.
3. Implementation owner modifies only approved files, after applicable documentation gates.
4. Independent test and security reviewers inspect results; write tests only if authorized and assigned ownership.
5. Main agent verifies combined changes and reports evidence. Commit/push/deploy are separate approved actions.

If the host does not support actual subagents, use sequential review passes and label them as such.
