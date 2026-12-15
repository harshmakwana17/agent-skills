# Dependencies And Blockers

Map each dependency to provider, consumer task, required deliverable, readiness criteria, needed-by date, owner, status and evidence. Distinguish hard prerequisites from preferred sequencing and internal from third-party dependencies.
- Inspect graph for cycles, missing inputs, external approvals, environment access, design/content/assets, API contracts, credentials, migrations and shared resources. Never place secrets in dependency logs.
- When blocked, record observed cause, time first blocked, affected tasks/milestones, responsible resolver, next action and escalation point. Keep blocked work visible and do not count it complete.
- Seek authorized workarounds: clarify requirement, use approved fixture or mock, resequence independent work, reduce scope via approval or revise forecast. Do not bypass authentication, quality or approval gates to unblock artificially.
- Validate dependency completion with agreed evidence (access works, asset approved, interface verified), not message alone. Recalculate forecast and notify decision owner via draft unless sending authorized.
Output: dependency map, blocker register, affected schedule and options. Stop only affected work where safe; continue independent approved tasks.
