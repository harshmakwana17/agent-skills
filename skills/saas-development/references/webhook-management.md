# Webhook Management

## Purpose and prerequisites
Inventory provider event types, signature algorithms and retry semantics. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Verify raw body and required headers before processing; store unique event identity; acknowledge after durable acceptance; process asynchronously if appropriate; reconcile ordering and retries.

## Example acceptance scenario
Same signed event arrives twice; state transition and credit happen once.

## Deliverables and verification
Event inbox, signature tests, retry/dead-letter and replay procedure. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Reference algorithm (provider-neutral pseudocode)
```text
verify signature using original request bytes and provider-specific headers
reject invalid signature or unacceptable replay according to provider policy
begin transaction
  insert event inbox with unique(provider, account, event_id)
  if already present: acknowledge existing durable receipt
commit
acknowledge accepted event
worker: reconcile authoritative provider state when necessary
  transactionally apply eligible transition + ledger + entitlement + outbox
  mark event processed; retry bounded failures; escalate dead letters
```
An event ID deduplicates delivery, not necessarily a business payment. Also constrain the financial transaction identity. Never acknowledge before durable acceptance unless the documented integration uses an equivalent safe synchronous commit. Avoid logging full signed payloads. See [sources](sources.md).
