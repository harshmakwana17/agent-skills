# Task And Backlog Management

Maintain a single authoritative task ID and link to approved requirements, WBS and evidence. Candidate backlog entries are not authorized work. Use stable fields: ID, title, scope, priority, owner, estimate/range, actual effort if observed, dependencies, status, acceptance criteria, test evidence, approval gate and revision.
- Suggested transitions: Backlog -> Todo -> In Progress -> In Review -> Testing -> Approved (if required) -> Done. Blocked is a visible state/flag with cause, owner and next action. Reopen when evidence invalidates completion. Not every workflow needs all states; define mapping to existing tool.
- Ready means necessary requirements and dependencies resolved, owner/capacity available and scope approved. Done means applicable acceptance and quality evidence, required approvals and docs synchronized; failed/unrun critical tests prevent Done.
- Order by value, risk, urgency and dependency with product owner input. Keep mandatory security and contractual work visible. Do not mark partial output complete, split tasks to game throughput or fabricate actual hours.
- Reconcile local and external IDs; do not create/update external issues or auto-assign people without authorization.
Output: ordered backlog, ready/blocked items, evidence-linked status and next approved tasks.
