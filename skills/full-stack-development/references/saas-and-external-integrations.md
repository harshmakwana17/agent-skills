# SaaS and external integration lifecycle

Only implement SaaS-specific features when approved. Ask about tenant model, plan limits, billing periods, cancellation, grace period, refund policy, seats, data retention, usage measurement and entitlement source. Do not assume every app needs subscriptions, admin roles or multi-tenancy.

## Subscription example
1. Frontend displays server-approved plan catalog; backend resolves price/currency/eligibility, not client-provided amount.
2. Create approved provider checkout in sandbox with an idempotency key and durable mapping to the intended account. Browser redirects may show pending, not granted access.
3. Verify webhook signature with provider-required raw body/timestamp handling. Verify event/account mapping and authoritative status. Deduplicate and handle out-of-order events or reconcile provider state.
4. Atomically update billing/entitlement records under approved policy. Queue external side effects durably where required. Handle retries, grace, refund and cancellation according to requirements.
5. UI reads current server-authorized entitlement; backend checks entitlement on protected operations. Reconcile stale caches and revoked access.
6. Test duplicate delivery, delayed payment, failure, cancellation, refund, concurrent requests, wrong account and unsigned events in sandbox. No actual charge or live activation without explicit authority.

## Other providers and async jobs
Record integration owner, scopes, configuration names, environment, rate limits, timeout, retry, idempotency, privacy, cost, webhook verification and degraded mode. Validate provider responses. Store only necessary data, redact credentials, use sandbox fixtures and safe synthetic identifiers. Limit concurrency and resource sizes; never blindly retry unknown outcomes. For uploads enforce authorization, file validation, storage scope, expiration and cleanup. For jobs use durable state, bounded retry, dead-letter/reconciliation plan if relevant; ensure users see accurate pending/failed status. For realtime, authorize connections and subscriptions, handle disconnect/reconnect, revalidate access and deduplicate events.
