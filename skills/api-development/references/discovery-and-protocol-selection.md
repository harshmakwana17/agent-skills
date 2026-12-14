# Discovery and protocol selection

Read [main skill](../SKILL.md) for approval authority. Inspect canonical docs, routes, schemas, consumers, middleware, dependency locks and actual test environment before asking questions. Never probe an external service without permission.

## Interview sequence
| Round | Decision | Evidence / output |
|---|---|---|
| 1 | Product goals, resource ownership, consumers, roles, actions | PRD/REQUIREMENTS and permission matrix |
| 2 | Existing language/framework, deployment constraints and approved protocol | ARCHITECTURE/DEPENDENCIES |
| 3 | Data fields, IDs, validation, writes, concurrency, pagination | API/DATABASE |
| 4 | Auth, browser credentials, public vs private access, provider endpoints | SECURITY/INTEGRATIONS |
| 5 | Traffic, latency, retries, rate limits, compatibility and support | PERFORMANCE/API/DEPLOY |
| 6 | Test environment, fixtures, acceptance criteria, rollback | TESTING/TASKS |
Ask only applicable unknowns. Record Q IDs in DECISIONS.md; each answer links affected docs and blocking phase. Mark owner proposals separately from confirmed choices. Recheck related requirements on each answer, including existing frontend clients. A static site may need no custom API. If user delegates, document recommendation and wait for applicable baseline/change approval.

## Protocol selection
| Option | Good fit | Trade-offs |
|---|---|---|
| HTTP REST | Resource CRUD, straightforward browser/service clients | Multiple requests; careful resource and cache design |
| GraphQL | Clients with varying data shapes and interconnected data | Demand control, resolver authorization, caching complexity |
| RPC/gRPC | Typed service-to-service calls and supported streaming | IDL tooling, browser/gateway and deployment constraints |
| SSE | One-way notifications or progress updates | Reconnect/resume and proxy buffering; not bidirectional |
| WebSocket | Interactive bidirectional collaboration | Stateful connections, per-message authorization and backpressure |
| Polling | Infrequent updates, simple infrastructure | Repeated requests; latency vs load trade-off |
| Webhooks | Asynchronous service notifications | Delivery duplicates, ordering, signing and retry handling |
These may coexist when justified; do not add a protocol for novelty. Verify provider/runtime support for long-lived connections, request limits and proxy behavior before proposing. Do not assume all hosting platforms support all transports. For external integrations distinguish provider API consumer from API producer. If public API, ask about support policy, versioning, quotas, documentation, sandbox and developer credential lifecycle.

## Readiness checklist
- Each operation has requirement and owner, actor, input/output and permitted side effects.
- Stack, authentication, protocol, tenancy, limits, compatibility and test decisions confirmed or appropriately N/A.
- No raw secrets in docs; no fabricated endpoints, costs, support guarantees or approvals.
- All applicable documents and implementation plan approved before write actions.
