# Product risk and dependencies

Maintain risk and assumption register: ID, category (value, usability, feasibility, viability, privacy, security, accessibility, compliance, delivery, operational), trigger, probability/impact rationale, severity, mitigation, owner, due/review date, residual risk, status and evidence. Use qualitative levels or calibrated scales with definitions; do not multiply ordinal scores into fake precision. Critical blockers cannot be traded for a higher RICE score.

Map dependency graph: requirement → design → API/data → implementation → tests → release; include external provider, permission, contract, resource and decision dependencies. Identify cycles, critical constraints, lead times, alternatives and ownership. No arbitrary dates; coordinate estimates with engineering and project management. Escalate unresolved access, payment, security or data retention rules before implementation.

Change request: baseline revision, proposed diff, why/evidence, affected users/features/docs/data/metrics, alternatives, effort/risk, migration/rollback, approvals and tests. Preserve existing work and obligations. Changes in scope, target audience, pricing, permissions, data, approved UI or deadline require impact assessment and explicit reapproval of affected plan.

Return risk register, dependency map, blockers, decision options and review triggers. Record risk acceptance by authorized owner, not unilateral agent waiver. Use [handoff](documentation-and-engineering-handoff.md).
