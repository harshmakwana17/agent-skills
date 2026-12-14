# Architecture and specialist ownership

## Design for boundaries, not folder count
Use feature-oriented organization and the repository's existing conventions. Separate UI/view state, transport contracts, application/domain behavior and persistence/infrastructure where useful. Integrated apps still need server-only boundaries. Avoid unnecessary service/repository wrappers when a simpler tested path suffices. A monorepo is a choice, not a prerequisite.

Illustrative split topology (adapt rather than scaffold automatically):
```text
apps/web/          # UI and safe API client
apps/api/          # endpoints and server-only services
packages/contracts/ # public validated schemas/types
packages/ui/      # optional shared UI
migrations/       # approved schema changes
tests/e2e/        # user journeys
```

## Ownership map
| Concern | Lead | Cross-layer output |
|---|---|---|
| Lifecycle | Project Orchestrator | Revision, approval, scope and state |
| Architecture | System Design | Approved topology, trade-offs and NFRs |
| UI | Frontend Development | Approved UI and interaction states |
| Services | Backend Development | Domain behavior and service boundaries |
| Data | Database specialist or backend | Constraints, migrations and queries |
| Transport | API specialist or backend | Validated public contract and compatibility |
| Identity | Auth specialist or backend | Access matrix and session behavior |
| Provider | Integration specialist or backend | Verified sandbox integration and failure semantics |
| Cross-layer delivery | Full Stack Development | Complete slice, contract agreement, real E2E evidence |

Read actual specialist skill instructions; names in this map are capability labels, not installed-tool claims. Full Stack owns the handoff and integrated evidence; it must not overwrite specialist rules or approval boundaries. For simple work use one agent. If a host supports independent subagents, provide task ID, approved revision, allowed files, contract version, dependencies, excluded scope, test evidence and stop conditions. Assign a single writer to shared contracts/migrations. Merge outputs locally only as authorized; no Git merge or commit without approval. Review actual diffs; a subordinate report is not sufficient proof.

## Contract and migration sequencing
Design one shared contract before parallel implementation. Define a compatibility window where clients may lag. Add backward-compatible schema fields and endpoints first, then migrate/backfill and switch consumers, then remove obsolete behavior only after approved verification. For a small coordinated deploy with no independent clients, document why simpler sequencing is safe. Do not allow a worker to invent a different contract or update shared docs independently without reconciliation.
