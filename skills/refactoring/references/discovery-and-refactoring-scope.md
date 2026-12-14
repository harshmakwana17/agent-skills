# Discovery and refactoring scope

Use before planning any structural change. Determine why the existing code is difficult to modify; cosmetic preferences alone are not sufficient grounds for broad changes.

## Intake
- Identify repository, target branch/revision, requested modules, maintenance goal, user journeys and affected roles. Read AGENTS.md and actual project decisions, tests, architecture, approved design and known issues. Inspect package manifest/lockfile and framework conventions. Capture unrelated edits without staging or removing them.
- Ask only missing material questions: Is the pain duplicate bug fixes, unstable component contracts, circular imports, hard-to-test logic, or navigation/state complexity? What behavior must remain unchanged? Which routes, devices, clients and integrations are supported? What budget and risk tolerance apply?
- Record boundaries: allowed paths, explicitly excluded files, existing public contracts, approved tools and test environment, permissible docs edits, separate permission for dependency changes or file deletion, rollback approach. Do not infer permission to run external tests or mutate a repository from review access.
- Treat unverified requirements as unknown. A screenshot is evidence of one state, not the full contract. Use prior approval records, source, tests and runtime evidence; distinguish intended behavior from observed behavior. Resolve conflicting evidence with user instead of choosing the easiest implementation.

## Inventory and risk
| Item | Inspect | Refactoring risk |
| --- | --- | --- |
| UI component | callers, props, refs, semantics, variants | state reset, focus loss, layout shift |
| CSS selector | cascade, CMS/custom scripts, responsive states | broken specificity or hidden consumers |
| API module | clients, contracts, middleware order | unauthorized access or incompatible response |
| Data access | queries, policies, transactions | changed ordering, locking, isolation |
| Animation | ownership, lifecycle, scroll state | flicker or stale triggers |
| Dependency | direct, peer, dynamic and build uses | production-only failure |
| File path | imports, routes, aliases, assets, package exports | broken deep links or case-sensitive build |

Assign stable change IDs and P0–P4 impact priority consistent with Code Review. Separate risk of proposed change from severity of existing issue. Note confidence and evidence; no artificial quality score. If an existing bug is found, create a separate finding and recommend Debugging. Do not make it a silent requirement of refactoring.

## Gate
Show baseline plan, affected paths, excluded scope, contract checklist, alternatives, expected benefit, test strategy, recovery and blocked areas. Require explicit approval before edits. If baseline evidence cannot be obtained, present a smaller safe change or defer the affected batch; never claim equivalence by inspection alone. Use [templates.md](templates.md) for scope and contract records.
