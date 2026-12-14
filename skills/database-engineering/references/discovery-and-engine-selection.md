# Discovery, access patterns and database selection

Use the Orchestrator question register, not a second interview document. Inspect actual schema, migration files, versions and approved requirements first. Classify gaps as owner decisions, researchable facts, implementation evidence, deferred scope or N/A. Prioritize 1–5 related questions at a time. Capture answers into canonical drafts immediately when authorized.

| Decision | Ask if missing | Why it matters |
| --- | --- | --- |
| Persistence | What must survive refresh/restart? Is an existing CMS sufficient? | Avoid unnecessary storage |
| Data ownership | Who owns records and who can share/edit/delete? | Schema and security |
| Access patterns | List, filter, search, sort, join, reporting or realtime? | Keys, indexes and model |
| Business invariants | What must never duplicate or exceed limits? | Durable constraints/transactions |
| Engine/provider | Existing approved DB? Managed or self-hosted? | Compatibility, cost and operations |
| Driver/ORM | Existing data access tooling and language? | Migration authority and runtime |
| Workload | Expected users, records, request mix and growth? | Capacity and pool design |
| Tenancy | Shared data, tenant-scoped rows, separate DBs? | Isolation and operations |
| Data lifecycle | Retention, deletion, export, audit, residency? | Privacy and storage |
| Recovery | Acceptable data loss/downtime; backup ownership? | RPO/RTO |
| Migration | Existing data, downtime, old clients, cutover constraints? | Safe rollout |

## Compare compatible options
| Option | Suitable when | Trade-offs to verify |
| --- | --- | --- |
| PostgreSQL | Relational constraints, joins, complex queries, transactional workloads | Hosting, pool, extensions, maintenance |
| MySQL/InnoDB | Existing compatible relational ecosystem | SQL dialect, isolation/locks, DDL behavior |
| SQLite | Embedded/local or small workloads with suitable write concurrency | Single writer, filesystem/durability, hosting persistence |
| MongoDB | Document-centric access patterns with bounded embedding | Duplication, schema validation, indexes, transactions and shard key |
| Supabase | Managed PostgreSQL with integrated data API/auth features when approved | RLS/grants, pooling, plan/backup and vendor dependencies |
| Cloud Firestore | Document and realtime access patterns suited to supported queries | Rules, IAM, composite indexes, read/write cost and contention |
| Firebase Realtime Database | JSON tree and realtime synchronization suited to path access | Denormalization, rules, query limitations and traffic |

No ranking without project constraints. Redis may serve approved cache/queue/data use with explicit durability; do not casually treat cache as authoritative storage. Other engines follow their installed-version docs. Confirm SQL/NoSQL semantics rather than translating APIs mechanically. For WordPress reuse supported schema and migration conventions; Webflow CMS is a managed content model, not a direct SQL server. Ask before introducing external storage.

## Estimate with explicit assumptions
Calculate daily operations from active users × actions × operations/action, peak requests from peak factors, storage from entity counts × observed or estimated record size plus indexes/overhead, and total pool demand from replicas × worker count × pool cap plus administration headroom. Label estimates and growth horizon; provider billing depends on actual plan, region and operations. Use measurements before promises. Record recommended option, alternatives, decision authority and revisit trigger in DECISIONS; update DATABASE, ARCHITECTURE, DEPENDENCIES, ENV names, PERFORMANCE and SECURITY as applicable. Do not begin schema code until approval.
