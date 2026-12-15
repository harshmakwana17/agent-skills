# Database Migrations

## Purpose and prerequisites
Inventory schema versions, data volume and compatible application versions. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Use expand/backfill/validate/contract for risky changes; test on representative sanitized data; establish backup, recovery, lock budget and explicit live approval.

## Example acceptance scenario
Adding a required column to populated table needs staged default/backfill, not an immediate destructive rewrite.

## Deliverables and verification
Migration plan, rehearsal evidence, lock impact and recovery decision. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.


