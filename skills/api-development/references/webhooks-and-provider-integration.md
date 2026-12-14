# Webhooks and provider integration

Use official provider documentation for the actual API/version. No production credentials, live endpoint registration, real charges or notifications without distinct authorization. Use sandbox or synthetic signed fixtures. Distinguish inbound events (provider calls us) from outbound delivery (we call subscribers).

## Inbound processing
1. Cap body size and retain exact raw request bytes required by provider signature scheme. Verify signature with trusted keys, timestamp/replay window and provider-specific algorithm/library before trusting data. Do not reserialize before verification when signature covers raw bytes. Support key rotation and constant-time comparison when applicable.
2. Parse and validate event type, ID, account/environment, version and required fields. Check provider/account mapping against trusted records. Reject or safely ignore unsupported events per provider policy.
3. Durably insert unique event identity scoped to provider/account/environment, or atomically claim it. Acknowledge only according to documented delivery contract, after durable receipt where asynchronous processing is used. Duplicate delivery is expected; do not repeat effects. Handle same ID with conflicting payload as a security/integrity exception.
4. Process authorized business transition in transaction or durable workflow. For payment, verify amount/currency/account/plan and actual provider state; never trust browser success or event order alone. Reconcile uncertain provider state using approved sandbox/authorized read, not blind retry.
5. Retry only retryable failures with bounded backoff; dead-letter or quarantine exhausted events with operator workflow. Keep audit trail of event ID/state, not secret payloads. Document ordering, late events and reconciliation.

## Outbound delivery
Use authorized registered destinations with SSRF/egress protections; verify ownership if required. Sign payload and timestamp using rotated per-subscriber secrets. Stable event ID and schema version; provide delivery attempt IDs. Bound concurrency, retries, timeout and response size. Avoid sending private fields unnecessary to subscriber. Provide revocation and retention procedures. Do not retry indefinitely; document manual redrive as separate authorized action.

## Provider API calls
Use server-only credentials, allowed scopes, timeouts, validated responses, provider-supported idempotency and rate-limit behavior. Do not propagate private provider errors to clients. Confirm sandbox vs production identity. If request times out after possible effect, reconcile status before retry. Never invent a successful integration based on mock response.
