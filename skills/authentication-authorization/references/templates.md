# Reusable authentication engineering templates

Use only relevant templates inside existing canonical project documents. Replace illustrative placeholders with approved project-specific values; no placeholder may be treated as approved or complete. Store no secrets, personal customer data or raw credentials. Record actual paths from the documentation index. These are documentation templates, not executable scripts.

## T01 — Discovery decision (DECISIONS.md)
```markdown
- Decision/question ID: AUTH-Qxx
- Requirement and affected docs:
- Question and compatible options:
- Recommendation and trade-offs:
- Owner answer / source / date:
- Status: open / proposed / approved / deferred / N/A
- Blocking phase and scope:
- Approved revision and implementation-plan reference:
```

## T02 — Provider and environment (INTEGRATIONS.md / ENV.md)
```markdown
- Provider / SDK / verified version:
- Environment: local / staging / production
- Identity authority and supported methods:
- Project/tenant identifier (non-secret):
- Approved callback origins and paths:
- Allowed scopes and client type:
- Variable names, purpose, server/public classification:
- Secret provisioning method (no values):
- Provider limitations, cost and source links:
- Sandbox setup and production authorization requirements:
```

## T03 — Identity architecture (ARCHITECTURE.md / DATABASE.md)
```markdown
- Actors and trust boundaries:
- Internal identity ID and external issuer/subject mapping:
- Account, membership and entitlement authorities:
- Session mechanism, token types and audience:
- Database relations and uniqueness constraints:
- Protected operation enforcement points:
- Provider outage and unknown-state behavior:
- Threats / controls / tests:
```

## T04 — Account state transition (USER-FLOW.md / REQUIREMENTS.md)
| Current state | Event | Authority / proof | Next state | Allowed operations | Failure / recovery | Test ID |
| --- | --- | --- | --- | --- | --- | --- |
| Project-specific state | Approved event | Trusted proof | Approved state | Scoped grants | Deny/recovery contract | AUTH-xx |

Include duplicate/concurrent transition behavior and session impact.

## T05 — Permissions matrix (SECURITY.md)
| Requirement ID | Actor / role | Action | Resource and tenant relation | Fields | Assurance | Entitlement | Allow/deny | Test |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AUTH-Rxx | Approved actor | Operation | Ownership / membership | Allowed fields | Required proof | Required feature | Decision | AUTH-xx |

All unlisted actions deny. Include anonymous, other user, other tenant, revoked/suspended, administrator and service principals as applicable.

## T06 — Protected API contract (API.md)
```markdown
- Route / method / operation ID:
- Authentication mechanism and token type:
- Required role, resource relation, tenant and assurance:
- Allowed input fields and response schema:
- Entitlement/quota condition:
- Transaction and concurrency requirements:
- 401/403/404 or other approved denial contract:
- Rate limits, CSRF and caching:
- Audit event and acceptance tests:
```

## T07 — Session policy (SECURITY.md)
```markdown
- Session topology and provider:
- Idle/absolute lifetimes and remember-me:
- Cookie name/flags/scope and CSRF approach:
- Issuer / audience / allowed token types and trusted key source:
- Refresh, rotation and concurrent refresh behavior:
- Logout, logout-all and revocation delay:
- Role/account status change enforcement:
- Step-up policy and private cache invalidation:
- Provider outage and recovery:
```

## T08 — Verification, recovery and MFA (SECURITY.md / USER-FLOW.md)
```markdown
- Purpose and factor type:
- Account/session/destination binding:
- Expiry, attempts, resend limits and single-use policy:
- Verified proof and state transitions:
- Enrollment/replacement/recovery authority:
- Session revocation and owner notification:
- Enumeration, replay and delivery failure controls:
- Sandbox test evidence required:
```

## T09 — Tenant policy (DATABASE.md / SECURITY.md)
```markdown
- Tenant and membership relations:
- Tenant selection and trusted membership lookup:
- Tenant-scoped queries, constraints and field policies:
- RLS/client rules and privileged SDK boundaries:
- Storage paths, signed URL and realtime authorization:
- Cache/job scope and membership revocation:
- Invitation / role grant / owner transfer invariants:
- Cross-tenant positive and negative test matrix:
```

## T10 — Entitlement policy (PRD.md / INTEGRATIONS.md)
| Feature ID | Subject | Plan/state | Quota and period | Role condition | Enforcement point | Downgrade/grace | Test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Project feature | User/tenant | Approved state | Approved limit | Scoped grant | Server operation | Approved behavior | AUTH-xx |

Record verified billing authority, event idempotency, out-of-order reconciliation and quota concurrency policy. Never use client payment success as authority.

## T11 — Reusable authentication UI (COMPONENTS.md / STYLE-GUIDE.md)
| Component | Consumer pages | Approved variant/state | Accessibility | Real or fixture | Acceptance test |
| --- | --- | --- | --- | --- | --- |
| Shared component | Actual consumers | Required state | Labels/focus/errors | Clearly identified | AUTH-xx |

Record naming/CSS decisions, real imports, guide route visibility, no credential telemetry and Style Guide approval if Client-First is selected. No unnecessary variants.

## T12 — Auth migration/release checklist (DEPLOY.md)
```markdown
- Approved old/new providers, scope and revision:
- Stable identity mapping and supported import proof:
- Conflict and duplicate identity policy:
- Sandbox dry run and sanitized reconciliation:
- Session coexistence/revocation, MFA and recovery:
- Backup and rollback/forward recovery plan:
- User/support communication plan:
- Production authorization, exact environment and operator:
- Post-release access and data integrity tests:
- Remaining blockers:
```

## T13 — Actual test evidence (TESTING.md)
| Test ID | Requirement | Environment/version | Command or procedure | Expected | Actual | Evidence reference (sanitized) | Status / blocker |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AUTH-xx | Approved requirement | Actual environment | Actual procedure | Contract | Observed result | Redacted proof | Passed/failed/not run/N/A |

Record test date, actors (synthetic IDs), preconditions and side effects. Do not record secrets or claim passing a test without observed evidence.

## T14 — Completion and handoff (PROGRESS.md / HANDOVER.md)
```markdown
- Approved scope / docs revision / plan:
- Actual files changed and excluded changes:
- Implemented identity and access controls:
- Actual tests and unresolved risks:
- Provider-specific limitations and recovery procedures:
- Canonical docs synchronized:
- Release/rollback readiness:
- Separate commit/push/merge/deploy/live action approvals: not granted unless documented
- Next action and blocker:
```
