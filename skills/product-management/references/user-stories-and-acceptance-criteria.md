# User stories and acceptance criteria

Use story format: As [actor], I want [capability], so that [outcome]. Link story ID to goals, FRs, business rules and evidence. Stories should be small enough for delivery planning but do not split away required security or consistency. Technical enablers can use problem/outcome format instead of forced persona language.

Acceptance criteria: observable Given/When/Then or clear testable statements. Cover happy path, invalid input, permissions, empty/loading/error states, retry, persistence, mobile and keyboard behavior where relevant. Avoid vague words like fast, intuitive or secure without a measure. Use synthetic data and approved environments in planned tests.

Example: US-001 as workspace owner I want to invite an editor to collaborate. AC-001 given permission and valid email, when invite is accepted, then editor gains scoped access; AC-002 unauthorized member cannot invite; AC-003 expired token cannot be used; AC-004 keyboard and screen reader can operate invite form; AC-005 failed send does not create misleading active membership. Exact expiry, consent and notification rules require confirmation.

A story can meet its criteria but still fail shared quality gates. Record status, dependencies, test evidence and unresolved acceptance conditions. Never mark a test passed solely because criteria exist. See [feature specifications](feature-specifications.md).
