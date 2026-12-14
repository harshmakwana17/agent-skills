# User acceptance and release readiness

Use approved PRD, requirements, designs, acceptance criteria and scope revision. Map each user-facing requirement to role, workflow, preconditions, steps, expected outcome, evidence and actual result. Include error/loading/empty states, recovery and critical negative cases, persistence and supported browsers/devices. For SaaS include role-specific access and subscription state where implemented; for agency websites include content, CMS, forms, navigation, responsive and metadata. UAT scenarios should be understandable by human stakeholders. Record stakeholder sign-off separately; agent cannot impersonate user approval.

## Recommendation rubric
- NOT READY: unresolved P0/P1, critical failed/blocked/not-run/flaky cases, unknown security/data/payment risk or mismatched revision.
- CONDITIONAL: only explicitly documented residual noncritical risks with owner, mitigation and human decision pending; do not silently accept risk.
- READY FOR USER REVIEW: agreed critical checks actually passed, evidence current, exclusions approved and noncritical risks documented. Not automatic release permission.

Check deployment identity and environment, regression suite, requirements traceability, accessibility/performance/SEO checks as agreed, security and rollback readiness. Distinguish unit/integration/mock/sandbox/browser/manual results. Report scope and limitations, real device gaps, untested providers and baseline problems. No guaranteed bug-free statement. No automatic deployment, CI gates, PR approvals or merge. Deployment & DevOps skill handles approved release plan when installed; Git & GitHub owns remote changes. Use actual `LAUNCH-CHECKLIST.md` and `QA-CHECKLIST.md` canonical paths if present; no duplicate docs. Retest affected cases if revision changes. Record human decision, not assumed acceptance.
