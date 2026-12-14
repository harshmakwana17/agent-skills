# Cross-layer discovery and stack decisions

## Interview protocol
1. Inspect approved docs, current source, package manifests, lockfiles, environment examples (names only), existing endpoints and data schema. Do not read or copy secrets unnecessarily. Locate existing question register and approval record.
2. Mark facts confirmed, proposals, delegated choices, TBD or reasoned N/A. Ask the next relevant unanswered batch; do not administer a generic exhaustive questionnaire. If the answer is unavailable, explain the consequence and suggest compatible choices.
3. Record each answer and affected requirement IDs in DECISIONS.md and immediately update authorized draft documents. Re-audit dependencies and contradictions. If an existing approved choice changes, open a change request, do not silently rewrite the baseline.
4. Before application writes, verify Orchestrator's complete baseline and approval of implementation plan. Do not scaffold a demo or install packages to make the decision appear complete.

| Decision | Example question | Canonical docs |
|---|---|---|
| Product scope | What is MVP and explicitly excluded? | PRD, SCOPE, REQUIREMENTS |
| User/tenant | Who can read/edit/delete each resource? Is there an organization workspace? | USER-FLOW, SECURITY, DATABASE |
| Frontend stack | JS or TS? Which framework/rendering model? | ARCHITECTURE, JS-RULES, DEPENDENCIES |
| Styling | Plain CSS, Sass, modules, Tailwind or native? | CSS-RULES, STYLE-GUIDE |
| Brand | Existing font or proposed Work Sans? Approved colors/logo? | BRAND-KIT, TYPOGRAPHY, COLORS |
| UI behavior | FAQ single/multi, drawer side, overlay/push, responsive motion? | COMPONENTS, ANIMATIONS, RESPONSIVE |
| Server | Runtime/framework, separate or integrated app? | ARCHITECTURE, DEPENDENCIES |
| Data | Relational/document/managed persistence? Driver/ORM? | DATABASE, ARCHITECTURE |
| Contract | REST/GraphQL/RPC/realtime? Existing external clients? | API, INTEGRATIONS |
| Authentication | Session/provider, roles, verification, revocation? | SECURITY, API |
| Operations | Region, hosting, budget, environments and availability? | DEPLOY, PERFORMANCE |
| Business | Pricing, limits, state transitions, failure, cancellation? | PRD, REQUIREMENTS, INTEGRATIONS |
| Quality | Browser/device matrix, tests, privacy, retention, accessibility? | TESTING, SECURITY, ACCESSIBILITY |

## Topology comparison
- Integrated full-stack framework: fewer deployable units, simple same-origin auth; check server runtime, long jobs, cache and platform restrictions.
- Separate UI/API: independent scaling or multiple clients; requires versioned contracts, CORS/session design, deployment sequencing and network error handling.
- Managed backend: reduces operational work; verify access policies, provider limits, portability, data residency and total costs. Client SDK use does not remove server authorization requirements.
- Static site with limited API functions: useful for simple marketing or content workflows; do not add a database/server if no requirement warrants it.
- Distributed services: only justified by real boundaries, scale, compliance or independent ownership; account for operational complexity, partial failures and consistency.

For each candidate compare compatibility with current project, team familiarity, hosting runtime, cost, security support, migration effort and testability. Pin chosen versions after checking installed/official supported versions. Do not treat a newer major version as automatically preferable. Record the decision and rejected alternatives, not just a technology list.
