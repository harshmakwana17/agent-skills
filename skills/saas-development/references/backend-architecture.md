# Backend Architecture

## Purpose and prerequisites
Define service boundaries and authoritative business rules. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Validate requests at trust boundaries; enforce auth and entitlement on server; use transactions for invariants; isolate side effects via outbox when needed.

## Example acceptance scenario
Order creation succeeds but notification fails; retry notification without creating another order.

## Deliverables and verification
Service contract, transaction boundaries, error taxonomy and integration tests. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.


