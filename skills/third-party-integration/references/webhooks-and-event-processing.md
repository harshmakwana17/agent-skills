# Webhooks and event processing

## Trust boundary
Register only authorized endpoints and event subscriptions. Keep secrets distinct per provider/account/environment and endpoint. Verify using official SDK/algorithm against exactly the received bytes when required; configure body parsing accordingly. Enforce bounded input size, signature timestamp tolerance where supported, constant-time verification through trusted libraries, event schema and expected account/mode. Do not treat IP allowlists or unguessable URL as sufficient signature verification. Never log secrets or complete sensitive payloads. Handle key rotation under documented provider rules.

## Durable inbox pattern (when justified)
```text
receive -> verify -> validate scope/type -> durable inbox insert
        -> acknowledge accepted delivery per provider contract
        -> worker claim -> reconcile current provider state
        -> atomic local business effect + processing state
        -> approved outbox effects / terminal result
```
Use a unique key such as provider + account + environment + event ID. Duplicate receipt is normal; if previously accepted, return the documented success acknowledgement without reapplying effects. Do not mark processed on receipt. Separate event idempotency from business transition idempotency; different event IDs can represent one logical effect. Persist before acknowledgement when asynchronous processing must survive a crash. Some callbacks require synchronous decisions; honor specific deadline and response contract instead of blindly queueing.

Workers need bounded claims/retries, recoverable leases, transaction boundaries and explicit failure state. For out-of-order events, compare authoritative current state/version; do not simply overwrite newer local state with an older event. Prevent concurrent processing from double-granting entitlements. Use dead-letter or manual review for exhausted/permanent failure; replay needs authorization, scope, dedupe preservation and audit. Reconcile events missed during downtime; check provider retry and retention windows.

## Verification
Use provider sandbox/official event tooling or signed synthetic fixtures. Test invalid signature, mutated body, wrong secret/account, replay, duplicate event IDs, different IDs same transition, out-of-order events, crash before/after commit, failed worker, expired lease and retry exhaustion. Confirm actual local effects and receipt state, not just HTTP response. No disable-signature workaround or live replay without approval.
