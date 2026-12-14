# Discovery and stack selection

Read project docs, manifests, lockfiles, runtime and hosting limits before suggesting changes. New projects follow the full Orchestrator baseline; existing projects keep the approved stack. Questions are owner decisions, not an exhaustive questionnaire. Group only necessary unanswered items and persist answers to DECISIONS.md plus affected docs. If the user says “you choose”, record bounded delegation and present resulting proposal for baseline approval.

| Decision | Ask if unknown | Canonical docs |
|---|---|---|
| Product | Which roles, workflows, rules, exclusions and success criteria? | PRD, REQUIREMENTS, SCOPE |
| Runtime | Which language/framework and deployment target? | ARCHITECTURE, DEPENDENCIES |
| Persistence | Relational, document, managed service, existing schema; ORM or native access? | DATABASE, CMS-STRUCTURE |
| Contracts | REST, GraphQL, RPC, events, SSE or WebSocket; which consumers? | API, INTEGRATIONS |
| Identity | Session/token/provider, user roles, tenant boundaries, admin access? | SECURITY, API |
| Operations | Availability, latency, volume, region, retention, backup, budget? | PERFORMANCE, DEPLOY, SECURITY |
| Side effects | Billing, email, upload, webhook, queues; retries and cancellation? | PRD, INTEGRATIONS, API |
| Testing | Which sandbox, fixtures and environments are authorized? | TESTING, ENV |

Compare compatible choices, not a list of every technology. Illustrative pairings: TypeScript with Express/Fastify/NestJS; Python with FastAPI/Django; PHP with Laravel or existing WordPress conventions; Java with Spring; Go with standard library or approved router; C# with ASP.NET Core; Rust with an approved web framework. For each verify exact versions, runtime support, maintenance, deployment limits, team familiarity, ecosystem, licensing and cost. SQL is often appropriate for transactional relationships; document databases may fit specific access patterns. Supabase and Firebase are platforms with different data and identity semantics, not interchangeable database engines. No forced ORM, serverless, microservices or Redis. If existing dependencies conflict with documented choice, surface before modifying.

For each decision record options, tradeoffs, source/version, owner answer or delegation, rationale, affected docs and blockers. Do not treat a suggested stack as approved. No installs or provisioning during discovery. Ask whether real services are needed or static/simple alternatives suffice. Never request real secret values in chat or Markdown; document variable names and secure setup process.
