# Api Design

## Purpose and prerequisites
Describe endpoints, inputs, response schemas and failure semantics. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Use versioned contracts, validation, pagination, auth scopes, rate limits and idempotency; return safe errors; test contract and resource access.

## Example acceptance scenario
Retry after network timeout must not duplicate a paid action.

## Deliverables and verification
OpenAPI or equivalent contract and request/response fixtures. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Contract sketch (illustrative)
`POST /v1/workspaces/{workspaceId}/projects` requires authenticated membership and project-create permission. Validate body schema, derive authorized tenant from membership, enforce quota atomically, and document idempotency scope and conflict behavior. Use 201 for a successful creation, 400/422 for documented validation failure, 401 for absent/invalid authentication, 403 or deliberate 404 for unauthorized resource access, 409 for documented conflict, and 429 for throttling as appropriate. Verify actual framework and contract semantics. See [sources](sources.md).
