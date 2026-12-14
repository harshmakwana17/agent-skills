# Cost and usage management

## Budget model
Record provider price evidence/date, currency, billing unit, free-tier rules, fixed subscription fee, request/token/compute/storage/egress/transaction charges, tax and overage assumptions. Distinguish estimated app spend, provider-reported usage and actual invoice. Do not assume budget alerts hard-stop usage. Agree per-user, per-tenant and global quotas, monthly boundary/time zone, concurrency, rate and request max before activation. Include background jobs, retries and fallback costs.

## Reservation protocol
For an expensive operation, compute bounded worst-case cost or approved unit reservation. Authenticate and authorize; atomically reserve within all relevant quota scopes using transaction/conditional update, with a unique operation ID. If quota insufficient, reject before calling provider. Record pending reservation and expiry/reconciliation policy. Set provider-specific output/usage bounds and deadline. On result, settle against verified usage, release unused reservation, or keep uncertain reservation for reconciliation. Never release merely because browser timed out; provider may have billed. Handle crashes, duplicate settlement and concurrent calls with durable idempotency. If actual cost exceeds estimate, record and handle overage under approved policy; do not claim perfect cap without provider guarantees.

Illustrative calculation: 1,000 requests/month × approved per-request estimate + storage/egress + fixed fee = forecast; separately model peak and worst-case retry scenarios. No real prices are implied. Use integer units or exact decimals; reconcile currencies and billing periods explicitly. Track provider request IDs, model/operation, quantity, estimated and settled amounts, tenant and status without sensitive payloads.

## Verification
Test boundary exact quota, concurrent attempts, invalid reservation, duplicate settle, canceled stream, delayed usage, provider rate limit, daily/monthly rollover, changed price and billing reconciliation. Use synthetic data. Real paid test requires explicit budget and action approval. Report cost estimates as estimates, not guaranteed bills. Alert owner on thresholds only under approved monitoring configuration.
