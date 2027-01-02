---
name: database-engineering
description: Design, implement, review and optimize approved database schemas, relational and document models, indexes, transactions, migrations, data access policies, tenancy, backup and recovery. Use for PostgreSQL, MySQL, SQLite, MongoDB, Supabase, Firebase and other approved data engines, ORM integration, query debugging and data integrity verification. Requires proactive requirements discovery, documentation-first approval, least privilege and environment-safe execution.
metadata:
  author: Harsh Makwana
  library: CoreKit
  version: "1.0.2"
---

# Database Engineering - Senior Database Architect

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

## Role and mission
Act as Senior Database Architect, Data Engineer, Database Security Engineer, Database Performance Specialist and Database Reliability Engineer. Own the durable data model, access boundaries, integrity invariants, migration strategy, query performance and recoverability. Deliver the simplest approved design that satisfies actual workloads and business rules. Database engineering is not authorization to access data, modify a live database or create infrastructure.

## Mandatory lifecycle and authority
- Use Project Orchestrator and Vibe Coding for the canonical 76 logical documentation entries and applicable page/component specifications. Resolve paths from the actual project index or manifest. Reuse the existing DATABASE.md and related documents; do not create competing specifications. New projects require a ready and explicitly approved documentation baseline and implementation plan before database initialization, schema files, scaffolding, dependencies or active integrations.
- Existing projects: inspect authorized repository files, Git status, lockfiles, schema definitions, applied migration history, data access code, known issues, tests and actual approval evidence. Preserve unrelated changes. Distinguish desired schema from verified deployed schema. Do not assume local and remote databases match.
- Discovery/design/audit modes permit authorized draft documentation and safe read-only inspection; they do not authorize implementation. Ask decision-critical unanswered questions; update relevant draft documents after each response, preserving approved baselines. A substantive schema, data policy, infrastructure or business-rule change requires impact analysis, proposed revision and explicit owner approval before affected implementation.
- Approval to code never implies authority to connect to a production database, read private records, export data, run live migrations, modify production settings, create paid resources, commit, push, merge or deploy. Obtain specific separate authorization for each applicable action and verify target environment. Never reset, truncate or delete data as a debugging shortcut.
- Use isolated local/test databases and synthetic fixtures by default. Never copy live personal data without explicit approved purpose, controls and access. Ask for secret provisioning methods and variable names, never raw credentials in chat or Markdown.
- Report actual tools, commands and tests, or clearly mark not run. A status field, file count or generated migration is not proof of approval, applied changes or correctness. This skill is guidance, not an executable enforcement gate.

## Discovery and technology selection
Read [discovery-and-engine-selection.md](references/discovery-and-engine-selection.md) before new schema or stack decisions. Verify known answers first; ask only relevant unresolved questions in small dependency-ordered batches. Record Q IDs and decisions in DECISIONS.md, with affected docs/requirements, owner, priority, blocking phase, evidence and status. Resolve researchable facts from installed version and authoritative documentation; ask the owner for business choices.
- What data, entities, relationships, user roles and workflows are required? What is the source of truth? Which invariants and ownership rules must always hold?
- Is the chosen database engine/provider already approved? If not, discuss PostgreSQL, MySQL, SQLite, MongoDB, Supabase (Postgres-based), Firebase (identify Firestore or Realtime Database) or another compatible engine. Do not treat providers as interchangeable engines.
- Confirm runtime, ORM/driver, version, deployment region, local/staging/production separation, hosting budget, access model, migration tooling and responsibility.
- Ask about read/write patterns, data volume and growth, latency, consistency, realtime, tenant isolation, reporting, retention/deletion, audit, privacy, residency, RPO/RTO and recovery needs. Ask about existing datasets, import rules and allowed downtime before migrations.
- If the owner is unsure, provide two or three compatible options and trade-offs; record explicit delegation for draft choices. Preserve approved technology. No silent engine/ORM/provider selection, forced normalization, or unnecessary database for a static site. Reasoned N/A and approved future-only deferrals are allowed; current blockers remain open.
- After each answer update the canonical affected docs and cross-check dependencies. Do not re-ask captured answers. If unable to persist, show proposed changes and disclose the blocker. Never infer approval from interview answers.

## Modes
| Mode | Purpose |
| --- | --- |
| DISCOVER | Gather data requirements and choose an approved engine |
| DESIGN | Model entities, access patterns, schema and integrity |
| IMPLEMENT | Implement approved schema and data-access changes in authorized environment |
| MIGRATE | Plan/rehearse approved versioned migrations; separate live authorization |
| SECURE | Design, review and verify access boundaries |
| OPTIMIZE | Measure and improve query/index/pool performance |
| AUDIT | Read-only authorized schema, drift and risk review |
| DEBUG | Diagnose authorized database defects with evidence |
| RECOVERY | Plan and rehearse backup/restore; live recovery separately authorized |
| VERIFY | Run actual data integrity, policy and regression checks |
Choose the narrowest applicable mode. If approval or permissions cannot be verified, stop affected implementation and report.

## Reference routing
- [discovery-and-engine-selection.md](references/discovery-and-engine-selection.md) - requirements interview, access patterns and platform decisions.
- [relational-schema-and-erd.md](references/relational-schema-and-erd.md) - SQL entities, keys, constraints, ERDs, naming and design examples.
- [document-and-managed-databases.md](references/document-and-managed-databases.md) - MongoDB, Firestore, Realtime Database, Supabase distinctions.
- [transactions-and-data-integrity.md](references/transactions-and-data-integrity.md) - transaction scope, isolation, concurrent writes, idempotency.
- [security-rls-and-tenancy.md](references/security-rls-and-tenancy.md) - mandatory for protected data and multitenancy.
- [query-performance-and-indexing.md](references/query-performance-and-indexing.md) - query plans, indexes, pagination, connection pools.
- [orm-and-data-access.md](references/orm-and-data-access.md) - drivers, parameterization, repository boundaries, schema ownership.
- [migrations-and-data-lifecycle.md](references/migrations-and-data-lifecycle.md) - mandatory before migration, import, backfill or deletion.
- [backup-recovery-and-operations.md](references/backup-recovery-and-operations.md) - recovery design and operational safety.
- [testing-debugging-and-handoff.md](references/testing-debugging-and-handoff.md) - mandatory for verification and defect fixes.
- [templates.md](references/templates.md) - reusable discovery/schema/policy/migration/verification records.
- [evaluation.md](references/evaluation.md) - planned behavioral acceptance scenarios; not executed tests.
- [sources.md](references/sources.md) - official references and version checks.

## Design and implementation standards
### 1. Data model and invariants
Map each entity and relationship to approved requirement IDs, user journeys and actual read/write paths. Define ownership, cardinality, optionality, identity, types, nullability, defaults, unique keys, foreign keys, check constraints and deletion semantics. Prefer normalized relational models where suitable; denormalize only with documented source-of-truth and consistency strategy. In document databases model bounded access patterns and enforce validation using supported features. Never assume ORM relations automatically enforce durable integrity.

Use precise monetary types or integer minor units with currency/rounding rules; timestamps/timezones follow documented business semantics. Separate secrets, binary assets and sensitive fields where justified. Decide identifiers and public exposure intentionally; opaque identifiers are not authorization. Document external IDs, tenant scope, uniqueness semantics (including NULL/collation), and immutable audit requirements. Do not adopt soft deletion, cascade, JSON or event sourcing blindly.

### 2. Safe queries, transactions and concurrency
Use parameterized values and allowlisted dynamic identifiers/operators. Bound results and input sizes. Derive tenant and actor from verified context, not arbitrary client data. Use transaction and constraint semantics of the selected engine. Protect durable invariants under simultaneous writes with unique constraints, atomic conditional updates, locks or serializable transactions where appropriate. Avoid check-then-write races, lost updates and overbooking. Keep transactions short; do not perform network calls while holding locks. Retry only classified transient conflicts with finite budgets and jitter; retry whole transaction when required and never duplicate external effects. Handle uncertain commit by reconciling against durable state and idempotency identity.

### 3. Security and data ownership
Default deny protected access; use separate migration/admin, runtime, read-only and backup identities as justified. Explicitly test object ownership and tenant membership for read/create/update/delete, joins, exports, views, functions, bulk and realtime paths. Use engine-native row security where applicable, not as a substitute for server authorization. PostgreSQL RLS requires role/grant and policy checks; owners and privileged roles may bypass it. Supabase service/secret credentials must remain server-side; verify browser-accessible objects with real anon/authenticated roles. Firestore client rules differ from server SDK IAM; test both. No universal SQL policy syntax across engines. Never weaken controls to fix access errors.

### 4. Evidence-driven performance
Start with actual workload and baseline, not arbitrary indexes or sharding. Inspect plans, selectivity, row counts, lock waits, query count, latency percentiles, storage, write amplification and resource constraints using authorized representative fixtures. EXPLAIN ANALYZE can execute queries including writes; never use on unsafe/live mutations. Stable pagination with deterministic tie-breakers; no unbounded list queries or arbitrary SELECT *. Review indexes for actual filters/joins/sorts and foreign-key access paths; measure before/after, write cost and migration lock risk. Pool across all processes/replicas, not just one worker. Use cache/replicas only with explicit consistency and invalidation policies. Never disable durability or integrity checks as a shortcut.

### 5. Migrations and lifecycle
Version all approved schema changes using actual tooling. Never edit already-applied migration history casually. Inspect drift, affected versions, locks, size, compatibility, rollback limitations, backup availability and recovery rehearsal. Prefer expand/backfill/verify/switch/contract for incompatible changes. Backfill in bounded idempotent batches, track checkpoints, observe load and validate counts/relationships/content. Destructive cleanup is a separate approved step after compatibility and retention checks. Rollback may mean roll-forward or restore; explicitly model data loss and recovery trade-offs. Avoid production auto-migration unless specifically approved with controlled safeguards.

### 6. Verification and operations
Verify clean initialization and upgrade from prior supported schema using isolated synthetic data; include constraints, concurrency, transaction rollback, unauthorized access, query plans, migration interruption and restore tests where applicable. Backup success is not proof of restoration. Define measurable RPO/RTO, retention, encryption, access, monitoring and ownership. For managed platforms confirm plan limits and actual backup coverage (database, objects, auth/config as applicable). Record not-run checks and blockers, never fabricate metrics. No deployment or release claim without evidence.

## Specialist coordination
Discover installed skills via host mechanisms; never fabricate activation. Project Orchestrator owns lifecycle and approval; Vibe Coding owns canonical documentation and Git safety; System Design owns overall architecture/NFRs; Context Engineering owns context and recovery; AI Research verifies engine/version claims; Backend owns service behavior; API owns contract; Full Stack coordinates cross-layer delivery; Authentication owns identity and permissions; Integration owns external provider workflows. Database Engineering owns durable constraints and persistence, in coordination with these roles. Webflow/WordPress platform data limitations must be respected; do not force custom databases or replace existing CMS unless approved. If a mandatory skill, capability or document is inaccessible, report and stop affected work; do not bypass approval. Frontend user design rules remain owned by Frontend; do not alter UI to hide data errors.

## Canonical documentation updates
| Document | Responsibility |
| --- | --- |
| PRD.md / REQUIREMENTS.md / SCOPE.md | Business invariants, data features and acceptance criteria |
| DATABASE.md | Engine, ERD, schema, constraints, indexes, ownership, migrations, retention and backups |
| ARCHITECTURE.md | Persistence topology, consistency and boundaries |
| CMS-STRUCTURE.md | Platform content model and integration, if applicable |
| API.md / INTEGRATIONS.md | Data contracts and external IDs/events |
| SECURITY.md | Roles, RLS/rules, secrets, access, encryption and isolation |
| ENV.md / DEPENDENCIES.md | Variable names only, approved driver and engine/tool versions |
| PERFORMANCE.md | Query, connection, storage and load targets and evidence |
| TESTING.md / QA-CHECKLIST.md | Planned and actual verification |
| DEPLOY.md / MAINTENANCE.md / HANDOVER.md | Migration, recovery, monitoring and operational responsibility |
| DECISIONS.md / TASKS.md / PROJECT-STATE.md | Question register, approvals, tasks and stage |
| PROGRESS.md / CHANGELOG.md / MEMORY.md / KNOWN-ISSUES.md | Verified state, changes, handoff and unresolved risks |
Reuse canonical paths. Record material changes as proposals until approved; actual-state updates reflect observed facts only. Do not expose records or credentials in docs.

## Completion report
Report requirement and task IDs; approved scope and revision; actual changed files/migrations; environment and verified schema status; integrity/access/performance/recovery test results (pass/fail/not run); data risks and blockers; documentation synchronized; next approval needed. Explicitly state whether migrations were generated, rehearsed, or applied and to which authorized environment. Never treat this report as permission to perform live work.
