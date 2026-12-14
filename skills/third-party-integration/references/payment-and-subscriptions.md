# Payment and subscriptions

## Provider selection and plan mapping
Compare approved Stripe, Razorpay, PayPal, Paddle or Lemon Squeezy based on merchant eligibility, settlement country/currency, fees, billing support, tax responsibilities, refunds and sandbox capabilities. Verify current docs. Merchant of record and processor models have different contractual obligations. Keep card data with hosted/tokenized checkout; never store raw PAN or CVV in this application.

Document mapping from internal plan/version to provider product/price, amount in correct currency units, billing interval, trial, discounts, proration, tax, grace period, invoice owner and cancellation behavior. Never accept client price, currency or arbitrary provider customer ID as authority. Resolve customer from trusted tenant mapping. Validate all money amounts using integer minor units or documented decimal representation; currencies differ.

## Checkout and state handling
- Record unique purchase intent scoped to user/workspace and approved plan. Call provider with documented idempotency mechanism and original parameters.
- Return hosted checkout link or approved public client configuration. A success redirect is UI navigation only; it can display pending until server reconciliation.
- Verify incoming signed event, account, mode, schema, event type, associated customer/subscription and expected business state. Retrieve authoritative state when ordering or payload is uncertain. Not every checkout completion means cleared funds.
- Apply state and entitlements using durable transactional constraints. An event receipt is not proof of completed processing. Multiple different events can describe the same transition; ensure business effects are idempotent independently of event ID.
- Keep payment status, subscription lifecycle, account role and entitlement separate. Handle renewal, delayed method, failed payment, trial end, cancellation at period end, immediate cancellation, refund, dispute and downgrade only under approved policy.

## Failure and support
If provider accepted a request but response was lost, reconcile using stored operation/external ID before any new charge. Reuse provider key only within documented semantics and retention; do not generate a new key to work around an uncertain result. For external refund/reversal, verify amount, currency, remaining refundable balance, tenant and separate authorization. Do not promise rollback of settled money. Record approved compensation and audit evidence.

## Test matrix
Use test-mode accounts and provider test payment methods; validate successful and failed payment, pending settlement, renewal failure, duplicate/out-of-order events, amount mismatch, wrong customer/mode, concurrent requests and cancellation. Reconcile provider dashboard/test API with local records and entitlements after refresh. Never use live cards, charge, refund, create billable resources or activate live events without explicit scope.
