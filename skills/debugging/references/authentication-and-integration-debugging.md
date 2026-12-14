# Authentication and integration debugging

## Identity and permissions
Trace identity provider -> callback -> session -> server authorization -> resource/tenant lookup. Confirm actual provider and library version, environment, redirect URL, cookie scope/flags, token expiry, issuer/audience, signature verification and clock skew. Never log tokens, passwords, OTP or recovery codes. Distinguish identity failure, role/ownership denial and subscription entitlement. Inspect session revocation and cached private data; do not weaken RLS, access policies or MFA to get a passing login.

## Provider failures
Confirm sandbox/live account, approved scopes, endpoint/API version, SDK, rate limits, quota and redacted provider error/request ID. Check serialization, timeout, retry behavior and provider status using authorized sources. External data is untrusted. Do not introduce new paid calls or fallback providers without approval. Avoid printing provider payloads containing private content.

## Payments/webhooks
Trace provider event ID, signature verification (raw body where required), durable event record, dedupe, business transition, database commit and entitlement update. Browser success redirect does not prove payment. For timeout/unknown outcome query authorized provider state before any repeat operation. Test duplicate and out-of-order events with signed sandbox fixtures; do not replay real webhooks or trigger charges, refunds, emails or subscription changes without specific permission. Verify idempotency across retries and crash windows. Distinguish payment success, entitlement grant and notification delivery.

## Verification
Synthetic identities, expired/revoked sessions, unauthorized tenant, callback mismatch, duplicate event, temporary provider failure, quota limit and recovery. Verify stored results and user-visible states, not just a mock success. Report live connectivity separately from sandbox evidence. If provider credentials unavailable, give safe instructions and label blocked tests.
