# Project Management Tools

Prefer existing system of record and native workflow; Markdown/local tracking is a valid fallback. GitHub Projects, Jira, Linear, ClickUp, Notion, Trello and Asana are optional. Verify current integration capability, permissions, workspace, plan and tool schema before proposing actions.
- Inspect authorized project/board, fields, statuses, IDs, access and automation triggers read-only. Map canonical task IDs to provider IDs; preserve user-created fields and history. Do not assume all platforms support identical workflows or automation.
- Draft a proposed batch of changes with exact objects, fields, owners and expected effect. Obtain authorization before create/update/delete, assignment, invitations, webhooks, notifications or automation. Never expose credentials; scope permissions and review unexpected trigger effects.
- Apply approved changes only, avoid duplicates with stable IDs or provider idempotency where supported, stop on partial errors, verify actual results and report partial completion. Do not silently retry non-idempotent writes.
- If missing connector or access, provide import-ready Markdown/CSV schema or instructions, not fabricated sync. No mandatory MCP, paid service or installation.
Output: tool mapping, action diff, permission checks and observed sync evidence.
