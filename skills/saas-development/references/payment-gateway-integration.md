# Payment Gateway Integration

## Purpose and prerequisites
Select provider based on verified geography, currency, product and contract eligibility. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Create checkout server-side from approved plan; bind order to customer and amount; verify signed server events and authoritative provider state; reconcile discrepancies; sandbox only without live authority.

## Example acceptance scenario
A browser redirects to success with no verified payment; keep entitlement pending.

## Deliverables and verification
Provider contract, sandbox cases, reconciliation and credentials inventory by name only. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Integration sequence
1. Server resolves approved price, currency and entitlement mapping, authenticates purchaser and creates a pending internal order with a unique reference.
2. Create provider checkout with an idempotency mechanism when supported. Send only public checkout data to browser.
3. Browser return displays pending or server-confirmed state; never grants paid access itself.
4. Verify provider event and reconcile account, order, amount, currency and status. Commit payment and entitlement changes atomically or via a durable outbox.
5. Run sandbox success, failure, pending, timeout, duplicates, refunds and reconciliation scenarios. Live credentials and charges require separate authorization.

Stripe and Cashfree have distinct signature and subscription contracts. Razorpay, Paddle and PayPal are options, not preverified adapters. Consult the exact provider product/version and account eligibility before implementing. See [sources](sources.md).
