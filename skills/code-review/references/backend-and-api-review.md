# Backend and API review

## Trace server behavior
Map route/middleware → identity → resource authorization → schema validation → business rules → persistence/integration → response. Review actual framework middleware order and error propagation. Check every mutation and privileged read, not only top-level routes. Inspect jobs and internal callers that can bypass normal request middleware.

## Contracts and reliability
- Verify request body/query/path types, maximum sizes, field allowlists, pagination bounds, stable ordering, filter semantics, response schema, status codes and safe error mapping. Check consumers and contract versioning; avoid breaking older clients without approved migration.
- Validate domain invariants server-side, including money/currency precision, plan rules, ownership, state transitions and allowed fields. Ensure validation failures do not mutate data. Check duplicate/concurrent requests, transaction boundaries, lost responses and idempotency scope. Return confirmed result only when durable success is known.
- Inspect timeouts, cancellation, bounded retries, backoff/jitter, external failure handling and queues. Non-idempotent operations must not be blindly retried after uncertain outcome; reconcile first. Check worker re-delivery and event ordering. Ensure rate limits and payload limits are meaningful across instances.
- Verify signed webhooks using provider-specific requirements, durable deduplication, replay rules, event/state validation and downstream entitlement updates. A success redirect is not payment verification. Keep role authorization independent from paid-plan access.
- Review logs and metrics for correlation IDs, actionable errors and redaction. Do not expose internals to clients; avoid swallowed exceptions and success responses for failed operations.

## Test expectations
Positive and negative cases for every sensitive endpoint: anonymous, wrong role, wrong resource, wrong tenant, invalid fields, duplicate request, conflict, provider timeout and retry. Verify response AND persisted state and external effects using authorized sandbox/mocks. Label mocked provider checks as such. Check backward-compatible clients. Route deep API work to API Development and integration specialists.
