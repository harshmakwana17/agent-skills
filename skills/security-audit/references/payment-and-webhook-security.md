# Payment integrity and subscription security

## Review
Use approved payment provider SDK/hosted checkout and test mode. Derive price, currency, product, tenant and quantity from trusted server rules; validate discounts and plan transitions. Never grant entitlements from browser success page or unverified client fields. Keep payment status, subscription status and authorization separate; document pending, failed, refunded, disputed and canceled states and reconciliation policy. Avoid storing raw card data; use provider tokenization and minimize sensitive payment metadata.

Verify webhook signature using provider-supported library and original request body as required; check expected account, event type, environment and timestamp/replay policy. Persist event identity with atomic uniqueness, handle retries and out-of-order delivery, acknowledge only after appropriate durable processing, and reconcile authoritative provider state for uncertain transitions. Design idempotent side effects and atomic entitlement updates; validate tenant association and prevent duplicate fulfillment. Bound retries and record dead-letter/recovery ownership.

## Verification
Use provider sandbox or local signed test events with synthetic records. Assert valid event accepted, invalid signature rejected, wrong environment/account denied, duplicate delivery no extra grant, stale event no incorrect transition, failed payment no premium access, and legitimate renewal/refund/cancellation follows approved policy. Check checkout totals and invoice access. Mocked webhook tests do not establish actual provider connectivity. Do not charge, refund, cancel or send live messages without separate authorization.

## Handoff
Coordinate Third-Party Integration and Authentication & Authorization. Avoid changing provider or commercial terms silently. Refer current provider documentation and relevant contractual requirements; do not claim PCI certification.
