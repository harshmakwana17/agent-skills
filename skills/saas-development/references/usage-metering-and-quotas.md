# Usage Metering And Quotas

## Purpose and prerequisites
Define unit, scope, time window, reset and overage rules. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Reserve quota atomically before expensive work; deduplicate usage events; reconcile reservation on success/failure; use consistent timezone and bounded concurrency.

## Example acceptance scenario
Two parallel AI requests target last credit; at most allowed usage is reserved.

## Deliverables and verification
Meter schema, atomicity tests and reconciliation procedure. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Atomic reservation pattern
```text
transaction:
  resolve tenant and active grant
  lock or atomically update usage bucket for tenant + meter + window
  if committed + reserved + requested > limit: reject
  insert unique reservation tied to request identity
perform bounded work outside transaction
transaction:
  settle actual units once; release unused reservation
```
Define recovery of expired reservations and uncertain external costs. Never release a reservation solely because the browser disconnected if paid work continues.
