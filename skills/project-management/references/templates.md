# Reusable project management templates

Use these schemas in existing canonical records. Fill real data only; proposed values must be labeled. UNKNOWN requires an owner and next step; N/A requires rationale. Each record carries revision, status, evidence, owner and applicable approval. Do not create blank deliverables or duplicate the 76-entry documentation system.

## T-01 — Project discovery brief

Fields: Project ID, stage, sponsor, request, existing baseline, constraints, Q-IDs, sources, confirmed answers, assumptions, blockers, next decision.

## T-02 — Project charter

Fields: Purpose, business case, objectives, non-goals, success criteria, sponsor, delivery lead, scope, proposed budget/range, constraints, decision rights, approval revision.

## T-03 — Scope and deliverable register

Fields: Deliverable ID, requirement IDs, new/changed/preserved/excluded, description, owner, client inputs, acceptance criteria, evidence, gate, baseline.

## T-04 — WBS dictionary

Fields: WBS ID, parent, deliverable link, work package, boundaries, owner, estimated effort, dependencies, completion criteria, coverage check.

## T-05 — Task and backlog record

Fields: Task ID, WBS/REQ IDs, title, priority, status, owner, estimated range, actual hours, dependencies, acceptance criteria, evidence, approval, blocker.

## T-06 — Methodology and workflow policy

Fields: Context, selected method, rationale, states, ready/done, WIP controls, cadence, artifacts, owners, exceptions and review.

## T-07 — Sprint plan and review

Fields: Sprint ID, goal, dates, capacity, chosen items, acceptance, dependencies, actual increment, review feedback, carryover, next actions.

## T-08 — Kanban flow dashboard

Fields: Period, item types, start/finish definition, WIP, throughput, cycle time distribution, age, SLE, sample size, bottleneck, action.

## T-09 — Estimation worksheet

Fields: Task ID, method, comparable evidence, unit, O/M/P or low/base/high, expected effort, assumptions, capacity, confidence, review owner.

## T-10 — Dependency schedule

Fields: Activity ID, duration, predecessor/type/lag, calendar, resource, ES/EF/LS/LF, float, baseline, forecast, actual start/finish, constraint.

## T-11 — Milestone and gate register

Fields: Gate ID, deliverables, criteria, prerequisites, approver, baseline date, forecast, evidence revision, status, actual approval date, next action.

## T-12 — Capacity allocation

Fields: Period, role/person as confirmed, work hours, leave, support, allocation, net capacity, task effort, overload, resolution, owner approval.

## T-13 — RACI and decision matrix

Fields: Deliverable/decision ID, responsible, accountable, consulted, informed, actual authority, escalation, ownership gap, confirmation.

## T-14 — Budget and variance ledger

Fields: Currency/tax/period, baseline, cost category, committed and actual cost, ETC, EAC, variance, assumptions, evidence, approval.

## T-15 — RAID register

Fields: Record ID, type, cause/event/impact, likelihood/impact scale, owner, status, response, trigger, due/review date, residual exposure, evidence.

## T-16 — Dependency and blocker log

Fields: Dependency/blocker ID, provider, affected consumer, readiness, needed-by, first blocked, impact, owner, workaround, escalation, evidence.

## T-17 — Change request

Fields: CR ID, baseline revision, requester, rationale, exact delta, alternatives, scope/cost/time/quality/security/SEO/data impact, decision, approval, revised plan.

## T-18 — Stakeholder and communication plan

Fields: Role, actual authority, information needs, channel, cadence, owner, access boundary, escalation route, confirmed agreement.

## T-19 — Status report

Fields: Period, revision, verified completions, current tasks, blockers, risk, budget/schedule forecast, RAG rationale, decisions needed, next approved actions.

## T-20 — Acceptance and traceability matrix

Fields: REQ ID, deliverable/task, criterion, test ID, environment/revision, expected/actual, evidence, result, reviewer, approval, residual issue.

## T-21 — AI-agent task packet

Fields: Task ID, owner, input/context, file boundary, allowed tools, prohibited actions, dependencies, required output, tests, stop conditions, handoff.

## T-22 — External tracker change proposal

Fields: Provider/workspace, canonical/provider ID, current field, proposed field, automation impact, approval, operation result, verification.

## T-23 — Handover and closure checklist

Fields: Scope/revision, delivered assets, acceptance evidence, release status, access transfer, docs, maintenance owner, open items, support terms, closure approval.

## T-24 — Retrospective and improvement log

Fields: Baseline vs observed outcome, evidence, worked well, problem, root hypothesis, improvement experiment, owner, review date, success signal.

## Illustrative task (not an actual project status)

```yaml
id: TASK-001
wbs: WBS-02.01
requirements: [REQ-001]
title: Implement approved homepage hero
priority: High
status: Todo
owner_role: Frontend Developer
owner_confirmed: false
estimate_hours: {optimistic: 4, most_likely: 6, pessimistic: 12}
actual_hours: null
dependencies: [DESIGN-001]
acceptance_criteria:
  - Approved design implemented at all required breakpoints
  - Existing interactions preserved and reduced-motion behavior tested
  - Applicable accessibility and console checks pass
approval_required: true
implementation_approved: false
evidence: []
```

Before moving this example to In Progress, confirm owner, approved design and plan, dependencies and test criteria. No status change is implied by the example.
