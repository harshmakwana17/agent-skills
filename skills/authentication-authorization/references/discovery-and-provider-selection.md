# Discovery and provider selection

## Entry procedure
1. Read the current project instructions and canonical docs. Inspect the installed dependencies, lockfile, identity tables, middleware, session adapters, deployment URLs, existing policy rules and tests through authorized read-only access. Do not inspect actual secrets.
2. Identify the identity boundaries: browser, mobile, public API, internal workers, third-party OAuth applications, database, object storage and administrative interfaces. Identify which service is authoritative for identity, memberships and entitlements.
3. Ask only unresolved blocking decisions below. Batch related questions; give compatible options and trade-offs if the owner is unsure. Record each answer with ID, source, revision and affected documents. Reuse approved choices. Do not install anything until documentation and implementation plan are approved.

## Decision inventory
| ID example | Question | Evidence/document |
| --- | --- | --- |
| AUTH-Q01 | Existing identity provider, runtime and approved SDK versions? | ARCHITECTURE, DEPENDENCIES |
| AUTH-Q02 | Public, invitation-only or administrator-created accounts? | PRD, USER-FLOW |
| AUTH-Q03 | Email/password, social login, magic link or passkey? | REQUIREMENTS, SECURITY |
| AUTH-Q04 | Is verified email required, and before which operations? | SECURITY, USER-FLOW |
| AUTH-Q05 | Which providers/scopes and linking policy? | INTEGRATIONS, SECURITY |
| AUTH-Q06 | Which factors, assurance and recovery methods? | SECURITY |
| AUTH-Q07 | Browser/mobile/service sessions, lifetimes, revocation and remember-me? | ARCHITECTURE, SECURITY |
| AUTH-Q08 | User types, roles, fields and resources; tenant membership? | REQUIREMENTS, DATABASE |
| AUTH-Q09 | Workspace ownership, invites, delegation and last-owner constraints? | DATABASE, API |
| AUTH-Q10 | Billing plans, quotas, downgrade and grace rules? | PRD, INTEGRATIONS |
| AUTH-Q11 | Account deletion, suspension, retention and recovery authority? | SECURITY, MAINTENANCE |
| AUTH-Q12 | Environments, expected usage, budget, email delivery, residency and compliance needs? | ARCHITECTURE, DEPLOY |
| AUTH-Q13 | Existing user migration, session coexistence and rollback? | DATABASE, DEPLOY |
| AUTH-Q14 | Auth accessibility, UI states and style guide policy? | COMPONENTS, ACCESSIBILITY |

## Provider shortlist (not defaults)
| Option | Good fit | Verify before recommending |
| --- | --- | --- |
| Supabase Auth | PostgreSQL-backed applications using Supabase | SSR cookie integration, verified identity API, RLS, token/claim refresh, email/MFA constraints |
| Firebase Auth | Firebase client applications | Client SDK versus Admin SDK, ID token revocation checks, tenant availability, Firestore rules, persistence |
| Clerk | Managed app identity and organization experiences | Organization features, session claims, webhook sync, provider plan, server SDK support |
| Auth.js | Integration with supported JavaScript frameworks | Actual package/version and adapters, session strategy, credentials flow restrictions, database needs |
| Better Auth | TypeScript application-controlled identity | Installed version, framework adapter, database, plugins, migration and security configuration |
| Auth0 | Managed federation and enterprise identity | Tenant settings, connection types, scopes/claims, MFA and plan availability |
| Cognito | AWS identity architecture | User pool configuration, app client types, hosted flows, token audiences and identity federation |
| Maintained custom solution | Explicit product/control requirements unmet by alternatives | Threat model, ongoing maintenance, password/token libraries, incident response, integration tests |

Managed auth does not replace application authorization. Libraries are not hosted identity services. Do not assert feature availability, pricing, regional support or limits without checking current official docs and actual project plan. Select one coherent identity authority; multiple providers need deliberate federation or migration design.

## Discovery outputs
- Identity and access decision register with approved/blocked states.
- Account flow diagram, actors, resource permissions and state transition table.
- Provider/environment matrix: development, staging, production; callback URLs and secret names only; sandbox testing method.
- Required documentation revisions, scope exclusions, acceptance criteria, risk and migration/rollback plan.
- Explicit owner approval before implementation. Provider configuration changes and live communications require separate authorization.
