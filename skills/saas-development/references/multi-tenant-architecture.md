# Multi Tenant Architecture

## Purpose and prerequisites
Choose shared schema, separate schema/database or dedicated deployment based on actual isolation needs. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Derive tenant from authenticated membership; scope rows, storage, cache, search and queues; test privileged roles and pooled connections; RLS is defense in depth.

## Example acceptance scenario
Tenant A supplies B's resource ID; all read/write paths deny without disclosure.

## Deliverables and verification
Tenant boundary map, isolation tests and privileged-access audit. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Isolation decision matrix
| Model | Benefit | Risk / required control |
| --- | --- | --- |
| Shared schema | Lower operating overhead | Tenant-scoped constraints, policies and query tests |
| Separate schema | Namespace isolation | Safe routing, migration fanout and connection management |
| Separate database | Smaller data blast radius | Provisioning, backup and operational complexity |
| Dedicated infrastructure | Custom isolation and capacity | Higher cost and fleet management |

For PostgreSQL, verify the actual database role, including owner and BYPASSRLS privileges; test both USING and WITH CHECK behavior. Set tenant context transaction-locally when using pooled connections, and fail closed if absent. Do not rely on RLS for external storage, cache or search. See [sources](sources.md).
