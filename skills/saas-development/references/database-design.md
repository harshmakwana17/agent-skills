# Database Design

## Purpose and prerequisites
Model entities, ownership, constraints and query access patterns. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Use keys, foreign keys and unique constraints; include tenant scope in relationships where relevant; choose indexes from measured queries; document deletion and retention.

## Example acceptance scenario
A tenant-owned child references another tenant's parent; reject through scoped constraints and authorization.

## Deliverables and verification
ERD, constraints, indexes, data classification and query plans. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.


