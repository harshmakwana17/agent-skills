# Authorization And Rbac

## Purpose and prerequisites
Define subject, action, resource, tenant and contextual constraints. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Deny by default; validate each server request and object ownership; separate global support permissions from tenant roles; test stale roles and direct API calls.

## Example acceptance scenario
A hidden admin button is invoked directly by regular user; server denies.

## Deliverables and verification
Permission matrix and resource-level negative tests. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.


