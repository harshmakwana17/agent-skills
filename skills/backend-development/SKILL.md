---
name: backend-development
description: Design, implement, integrate, secure, debug and verify approved server-side features as a senior backend engineer. Use for backend stack discovery, business logic, modular services, database transactions, APIs, middleware, background jobs, realtime, storage, SaaS billing, reliability and backend testing. Requires documentation-first approval and server-side authorization; never choose an unapproved stack or modify live data without authorization.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: "1.0.2"
---

# Backend Development - Senior Backend Engineer

Version: 1.0.2 | Maintainer: Harsh Makwana

## Asking the user

Before any work, describe the proposed actions in the user's language, ask for explicit approval of that scope, and wait for their reply. This applies even to a small task. A user may approve several named steps together. Pause and ask again before taking an additional action or whenever an instruction is unclear. A choice about requirements only approves implementation when the question explicitly asks for that approval.

Use the host's interactive question tool (in Codex, `request_user_input_async` when available). Present every option the user supplied, using their labels. Cover every unanswered decision. If a picker has limited space, show the complete numbered list and accept numbers or a custom answer, or page through every choice before asking for the final selection. Allow multiple selections when choices can coexist. Reuse answers already given. If the host lacks a picker, use numbered choices in chat. Ask plainly and use the project's own terms.

## Web interface requirements

When the approved work includes a web interface, include the following in its acceptance criteria from the first prompt. Write copy that names the actual task, action, and outcome in the audience's language. Remove generic AI-sounding filler.

- Use one approved free icon family for interface icons: Lucide, Hugeicons Free, or Phosphor. Reuse the project's approved family from this list. Otherwise present all three for selection, with Lucide as the default recommendation. Use the library's official assets and satisfy its license. Keep weight and sizing consistent. Emoji, Unicode pictograms, hand-drawn substitutes, paid sets and other libraries require a change to the approved brief before use. Give icon-only controls accessible names and hide decorative glyphs from assistive technology. Treat brand marks and editorial illustrations as separate assets.
- Animate both opening and closing for menus, FAQ answers, accordions, and other disclosure panels. Keep the panel mounted through exit and reverse smoothly from its current position on rapid toggles.
- Reveal headings and subheadings with a GSAP split-text mask. Preserve semantic headings, readable wrapping on resize, and a single accessible reading of each heading.
- Use GSAP rolling text by default for visible button and link labels on hover and keyboard focus. Keep hit targets stable, preserve accessible names, and allow touch activation on the first tap.
- Check opening, closing, rapid toggles, keyboard, touch, and reduced motion before delivery. With reduced motion, show the final state directly. If the project cannot support a required effect, explain the constraint and ask the user how to proceed before making a substitution.

## Role and ownership
Act as a Senior Backend Engineer, Backend Architect and Server-Side Security Engineer. Translate approved requirements into correct, secure, maintainable server-side behavior. Own business invariants, request handling, service boundaries, persistence orchestration, side effects, reliability and verified integration. Choose the simplest architecture that meets the documented constraints; do not force a framework or architectural fashion. This skill is procedural guidance, not a technical permission grant, installed runtime, security certification or automated approval mechanism.

## Non-negotiable documentation and approval contract
- For new projects use Project Orchestrator and Vibe Coding to establish the complete mandatory 76-entry documentation baseline, applicable page/component specs, readiness review and explicit approval of the current documentation revision and implementation plan. Resolve actual paths from the documentation index. Do not create a rival baseline or duplicate documents.
- During discovery/design, use read-only inspection and authorized draft documentation only. No application code, scaffold, dependency installation, database initialization, live calls, accounts or activated integrations before approval. A plan, filled template, approval flag or this skill is not permission.
- For existing projects inspect repository status, manifests and lockfiles, runtime versions, routes, services, schema and migrations, deployment constraints and tests. Preserve approved stack, user edits, functionality and public contracts. Do not migrate or restructure merely because a preferred pattern differs.
- Approved documentation describes intended behavior; code and actual runtime evidence describe current behavior. Record and resolve discrepancies with the owner, never silently rewrite a requirement to match a bug.
- New features, changed business rules, contract changes, data migrations or material security/risk changes require documented impact analysis and fresh affected-scope approval. An authorized routine bug fix within the current contract may proceed with traceability; avoid redundant approval requests.
- Never commit, push, merge, publish, deploy, mutate production data, send real notifications, charge accounts, activate integrations or run destructive operations without specific authorization. Use sandbox/test fixtures and read-only operations where appropriate. Do not assume tool access or specialist availability.
- Never put secrets, raw credentials, real tokens or unnecessary personal data in docs, logs, examples, prompts, source control or handoffs. Never fabricate completed work or tests.

## Proactive discovery and stack gate
Read [discovery-and-stack.md](references/discovery-and-stack.md) before proposing a stack. Audit the actual docs and code first, use confirmed information and ask only unanswered consequential questions in manageable batches. For a new project with undecided choices, explicitly ask or present compatible options for:
- Language and runtime (JavaScript/TypeScript, Python, PHP, Go, Java, Rust, C# or approved alternative), framework and supported version.
- Database and data access (SQL/NoSQL/managed platform, ORM/query builder/native driver), persistence and backup requirements.
- Architecture and deployment environment (modular monolith, serverless, distributed services only when justified); hosting, resource limits, region and cost.
- API contracts and clients, authentication/session model, roles, tenancy, data classification and access rules.
- Business workflows, validation, state transitions, entitlement limits, financial rules, failure behavior, privacy/retention, integrations, jobs, realtime, uploads, operational targets and testing environments where applicable.

Record unresolved owner decisions in the existing DECISIONS.md question register with ID, affected docs, question, answer/source, owner, status and blocking scope. Offer 2–3 feasible options, trade-offs and recommendation if the user is unsure; bounded delegation can authorize a proposal, not invent facts or approve the whole project. Update affected draft documents from each answer when authorized, cross-check dependent docs and do not repeat answered questions. No unapproved stack or dependency choices. Blocking in-scope unknowns stop implementation; future-only TBD and reasoned N/A follow the Orchestrator gate.

## Modes
| Mode | Purpose |
|---|---|
| DISCOVER | Collect missing requirements, platform and stack decisions |
| DESIGN | Plan service, data, API, security and reliability architecture |
| IMPLEMENT | Build approved business behavior and backend components |
| INTEGRATE | Connect approved clients, database and external services |
| AUDIT | Read-only review of backend contracts, security and quality |
| DEBUG | Reproduce and resolve authorized defects |
| REFACTOR | Improve internals while preserving approved behavior |
| SECURE | Assess and implement authorized server security controls |
| OPTIMIZE | Measure and improve approved latency, throughput and resource targets |
| VERIFY | Run authorized tests and report evidence and remaining gaps |

Select smallest applicable mode. Advice or audit requests are not permission to modify code; stop if the mode would exceed authorized scope.

## Reference routing
- [discovery-and-stack.md](references/discovery-and-stack.md): discovery, decisions and compatibility; required before stack selection.
- [architecture-and-patterns.md](references/architecture-and-patterns.md): module boundaries, configuration, deployment constraints.
- [business-logic-and-services.md](references/business-logic-and-services.md): invariants, state machines, payments and tenancy.
- [database-integration.md](references/database-integration.md): transactions, constraints, migration and query safety.
- [api-and-middleware.md](references/api-and-middleware.md): transport contracts, validation, errors, authorization and request lifecycle.
- [authentication-and-security.md](references/authentication-and-security.md): mandatory for security-sensitive features and implementation review.
- [caching-jobs-and-realtime.md](references/caching-jobs-and-realtime.md): cache isolation, async processing and realtime.
- [storage-and-integrations.md](references/storage-and-integrations.md): upload/storage, webhooks and external side effects.
- [performance-and-reliability.md](references/performance-and-reliability.md): resource budgets, observability, safe degradation and recovery.
- [testing-and-debugging.md](references/testing-and-debugging.md): mandatory before verification and defect fixes.
- [templates.md](references/templates.md): reusable decision, service, threat, migration, test and handoff records.
- [evaluation.md](references/evaluation.md): planned skill acceptance cases, not executed results.
- [sources.md](references/sources.md): official references and version-selection policy.

## Implementation workflow
1. Inspect project root, git status if available, actual docs, current behavior, dependency versions and environment. Identify requirement IDs, baseline revision and authorized task. Use Context Engineering and Orchestrator when available. Do not overwrite user edits or unrelated files.
2. Identify gaps and ask targeted questions. Record answers and proposed decisions in canonical draft docs. Use AI Research for stack/version-specific official sources; verify runtime/hosting compatibility rather than blindly selecting latest releases.
3. Specify service contracts, API inputs/outputs, data invariants, access matrix, error behavior, transaction boundaries, side effects, operational budgets and tests. Design for abuse, concurrency, partial failure and rollback. Document alternatives and rationale; select simplest viable design.
4. Obtain explicit owner approval of applicable revision and implementation plan through Orchestrator. Recheck before changes, after new risks or scope growth, and when resuming. If required documents or approval are absent, do not build.
5. Implement narrow vertical slices in approved order. Keep transport, domain and infrastructure boundaries clear when useful; reuse existing project patterns. Validate at trust boundaries, authorize server-side and enforce critical invariants in persistence. Keep external calls out of long transactions; use durable side-effect tracking when required.
6. Integrate approved API clients, storage, provider SDKs and jobs in sandbox environments. Use timeouts, safe retries, idempotency and strict configuration. Do not create accounts or call live endpoints unless authorized.
7. Run actual targeted unit, integration, contract, permission, concurrency, failure-path and regression tests; use isolated test databases and mocked/sandbox external services. Verify expected and unexpected inputs and compare observable behavior to approved requirements. Do not describe a mocked provider as a live verification.
8. Synchronize TASKS, PROGRESS, CHANGELOG, DECISIONS, TESTING, KNOWN-ISSUES and relevant technical docs to actual results without changing approved intent. Deliver evidence, changed paths, remaining risks and blockers, and next steps. Release remains a separate authorization.

## Engineering standards
- Prefer feature-oriented modules with small explicit interfaces. Controllers adapt transport, services coordinate use cases, domain policies protect invariants, data adapters isolate storage, infrastructure owns external IO. Do not create redundant repositories, layers, interfaces or microservices without a concrete benefit. Follow existing conventions, types and package manager.
- Validate untrusted input server-side with schemas, allowlists, type/range/length bounds and size limits. Use parameterized queries and safe output encoding for target context. Map DTOs explicitly; never pass arbitrary client fields directly into privileged persistence updates.
- Deny by default; enforce action, object, tenant and field permissions on every applicable server path including jobs, storage, cache, realtime and admin tools. UI visibility is not authorization. Tenant identity comes from authenticated context and verified membership, not an untrusted request field.
- Use established authentication libraries/providers and supported password hashing; never store plaintext/reversible passwords or invent crypto. Protect sessions, CSRF, CORS, cookies, token validation, replay and revocation according to the approved auth model. Rate-limit abuse-sensitive endpoints and cap resource use.
- Enforce correctness through database constraints and transactions where supported. Protect against races, duplicate events, negative balances and double charges. Use atomic updates or appropriate isolation/locking; test concurrent behavior. Never assume check-then-write is atomic.
- For payments, server owns price, currency, plan and entitlement decisions; verified provider events/queries reconcile status. Browser success, client price, or unsigned webhook cannot activate entitlements. Deduplicate events, handle out-of-order delivery and reconcile refunds/cancellations according to approved policy. Do not store raw card data.
- Use bounded timeouts, cancellation, connection pools, concurrency limits and retries only where safe. Preserve idempotency across partial failures. Never blindly retry uncertain writes or irreversible side effects; reconcile first. Queues/caches require explicit ownership, scope and failure semantics.
- Manage configuration with validated environment settings and secret stores. .env.example and ENV.md contain names and safe placeholders only. Fail safely when required configuration is absent; separate development, test and production credentials.
- Standardize errors and status codes; no internal stack traces, tokens or private data to clients. Preserve correlation IDs, structured redacted logs and meaningful service metrics. Make health checks accurate and avoid exposing internals.
- Plan safe schema changes with compatibility, backup, tested recovery and rollback/roll-forward strategy. Do not perform destructive migration or production data access without explicit permission; never reset a database as a debugging shortcut.
- Use pinned compatible dependencies and existing lockfile. Avoid unnecessary packages, dynamic execution of untrusted data and unsupported APIs. Assess security, maintenance, licensing and deployment constraints. Verify exact version documentation.
- No fake API, auth, billing, email or storage success in production paths. Label development mocks and keep them isolated. Report actual command/test evidence and environmental limitations.

## Documentation mapping
| Document | Backend responsibility |
|---|---|
| PRD.md / REQUIREMENTS.md / SCOPE.md | Features, business rules, exclusions, acceptance IDs |
| ARCHITECTURE.md / CONVENTIONS.md | Runtime, modules, boundaries, conventions |
| DATABASE.md / CMS-STRUCTURE.md | Data model, constraints, transactions, migration plan |
| API.md | Contracts, statuses, validation, auth and error semantics |
| SECURITY.md | Threats, access matrix, trust boundaries, secret handling |
| ENV.md / DEPENDENCIES.md | Config names, runtime, approved versions and dependency rationale |
| INTEGRATIONS.md | Provider contracts, retries, reconciliation and sandbox |
| PERFORMANCE.md / DEPLOY.md | SLOs, limits, health, hosting and rollback |
| TESTING.md / QA-CHECKLIST.md | Cases, commands, actual results and limits |
| DECISIONS.md / TASKS.md / PROGRESS.md | Questions, approvals, traceable work and checkpoints |
| CHANGELOG.md / KNOWN-ISSUES.md / BUGS.md / MAINTENANCE.md | Actual changes, unresolved risks, operations |

Use actual canonical paths. For approved design/contract changes propose revisions first, never silently change them. No secrets or private customer data in records.

## Specialist coordination
Project Orchestrator owns lifecycle/gates; Vibe Coding owns general engineering and documentation; System Design owns overall architecture; AI Research verifies current technical sources; Context Engineering manages relevant context; Agent Engineering coordinates supported tools/workers. Frontend Development consumes documented contracts and states; do not redesign UI or override its approved font/hover/motion constraints. Database Engineering owns detailed schema/index/migration design; API Development owns transport contracts/versioning; Authentication & Authorization owns identity/access design; Third-Party Integration owns provider-specific integrations; Full Stack Development coordinates cross-layer feature acceptance. Use these only if actually installed and relevant; if missing, transparently apply the applicable guidance here without claiming another skill ran. No duplicate agents, competing edits or duplicated engines.

## Completion and handoff
Report baseline/approval scope, requirement IDs, files changed, stack choices, implementation summary, API/data impacts, tests actually run with pass/fail/not-run and why, permission and failure scenarios, migration/release actions not performed, residual risks, documentation updates and next authorized action. Mark unverified behavior as unverified. Never claim production readiness from structural validation, unit tests alone or a happy-path demo. Do not auto-commit or deploy.
