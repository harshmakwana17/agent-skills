# Scheduling And Critical Path

Model a schedule as activities with durations, dependencies, calendars and resources. Validate missing links, circular dependencies and unconstrained work before computing dates.
- Use finish-to-start as default; start-to-start, finish-to-finish or other constraints only with documented rationale. Include external approvals, asset delivery, integration readiness, QA and release windows. Use workday calendars and consistent time zone.
- For a simple unconstrained finish-to-start network: forward pass ES=max predecessor EF, EF=ES+duration; backward pass LF=min successor LS, LS=LF-duration from project finish. Total float=LS-ES; zero float identifies critical paths in this model. Example A(2d)->B(3d) and A->C(1d), both before D(2d): finish 7d, A-B-D critical, C has 2d float.
- Resource leveling, calendars, lag and constraints can alter critical path; validate the actual schedule rather than assuming longest raw task chain. Watch near-critical paths and negative float.
- Baseline approved schedule; record actual starts/finishes and remaining duration, forecast and variance. Never compress by skipping required tests or approvals. Present recovery options with trade-offs.
Output: dependency network, milestone forecast, critical path, float/constraints and schedule risks.
