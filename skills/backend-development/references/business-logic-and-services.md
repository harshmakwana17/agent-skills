# Business logic and services

Model business rules before implementation. Each operation declares preconditions, actor, authorized action, state transition, invariants, atomic writes, external effects, result, failure semantics and acceptance cases. Use explicit transitions rather than arbitrary updates. Reject illegal transitions server-side. Use database constraints or equivalent mechanisms for invariants under concurrency.

For SaaS define tenant membership, roles, plan entitlements, quotas, billing lifecycle, cancellation and retention. Derive tenant identity from verified auth and membership. Apply tenant scope to every read/write, cache entry, job and realtime channel. Include cross-tenant negative cases; do not rely on obscurity of IDs. Check usage limits atomically; client counters are display only.

Billing example (provider-neutral, adapt to approved policy):
1. Client submits plan identifier; server retrieves approved pricing and eligibility, derives currency and account.
2. Create provider checkout using a server-side key and scoped idempotency strategy, record correlation.
3. Redirect or display pending status, not entitlement success.
4. Verify provider event authenticity and target account, deduplicate durable event ID, reconcile current provider state and allowed transitions.
5. Commit subscription state and entitlement updates atomically where possible; schedule external notifications via durable job/outbox if needed.
6. Reconcile partial failures, duplicate/out-of-order events, refunds, cancellations and renewals against approved policy. Audit without logging card or secret data.

Money: use integer minor units or approved exact decimal representation, currency-aware rounding; no floating-point money arithmetic or trusting client totals. Date/time: store canonical timestamps with explicit timezone semantics; define calendar boundaries, retries and DST for billing/schedules. External calls are not made transactionally atomic by a DB transaction; use reconciliation/outbox or compensating operations when required. Never perform live charges during development/testing.

For refactors capture existing behavior with characterization tests, preserve public response/contracts and approved semantics; separately propose any behavior change. Don't make a service succeed by swallowing failures or silently defaulting unauthorized states.
