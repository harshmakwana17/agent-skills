# Integration architecture

## Boundaries and responsibilities
Use the smallest architecture that meets requirements: a reusable service module may be enough. Add an adapter for multiple providers, reusable operations or isolation from vendor changes. Keep external DTOs out of domain/UI types. API Development owns the application-facing contract; Backend owns business rules; Database Engineering owns durable constraints and transactions. Integration owns provider behavior and translations.

Illustrative layout (adapt to approved stack):
```text
src/
  integrations/
    payment/
      contract.ts
      provider-adapter.ts
      mapping.ts
    email/
      service.ts
    ai/
      service.ts
  services/
    billing.ts
  api/
    webhooks/
  workers/
```
No dependency or folder is mandatory if unused. Do not add interfaces for their own sake. Expose explicit capabilities rather than falsely treating all providers as interchangeable.

## Mutation lifecycle
1. Authenticate actor and authorize resource; validate intent and server-owned configuration.
2. Persist a scoped operation record and unique logical intent. Reserve required quota.
3. Invoke provider with approved deadline and provider-specific idempotency support.
4. Map result to accepted, confirmed, rejected, or unknown. Never map a timeout to definite failure.
5. Persist observed identifiers and state; apply business changes transactionally when appropriate.
6. Reconcile unknown and partially completed states against provider authority. Emit approved side effects using an outbox if reliability needs justify it.

A local transaction cannot include atomic commit of an external HTTP request. Avoid holding locks across long network calls. Durable state and compensation are required when partial success matters. Use unique constraints for intent and event receipt, not a process-local boolean. Correlate provider account, environment, external object and tenant. Reject conflicting ownership rather than guess mapping.

## Contract checklist
Operation name, actor, tenant, input/output schema, external fields, auth scope, deadline, retry policy, idempotency key lifetime, external IDs, error mapping, source of truth, retention, metrics, acceptance evidence and recovery. Verify no private vendor DTO reaches browser logs or UI. Preserve provider-specific errors internally only after redaction.
