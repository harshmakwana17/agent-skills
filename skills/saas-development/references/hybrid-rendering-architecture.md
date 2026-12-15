# Hybrid Rendering Architecture

## Purpose and prerequisites
Choose SSG, SSR, CSR or hybrid per route based on freshness, privacy and interactivity. Identify the approved requirement IDs, current revision, environment and applicable authority before acting.

## Procedure and decisions
Prefer genuine public route rendering; isolate browser-only editors; avoid hidden duplicate content and private data serialization; test hydration, layout and direct navigation.

## Example acceptance scenario
Prerender causes editor hydration failure; retain client boundary and verify original functionality.

## Deliverables and verification
Rendering matrix, source HTML, browser console and regression results. Record actual evidence, environment, owner, unresolved decisions and PASS/FAIL/BLOCKED/NOT RUN/N/A for applicable checks. Never convert a proposed control into a claim of implementation.

## Route defaults (not mandatory stack migration)
| Route | Candidate rendering | Indexing |
| --- | --- | --- |
| Marketing / docs | SSG or SSR | Index when public and canonical |
| Public tool | SSG/SSR shell with interactive client component | Index if useful public content |
| Login / register | CSR or SSR | Generally noindex |
| Dashboard / editor | CSR or authenticated SSR | Private; noindex secondary |
| Unknown route | Host/framework not-found handler | Actual HTTP 404 |

For React, inspect installed React version and rendering API before implementation. Render genuine route components, avoid browser-only APIs at server evaluation, isolate client-only editors and ensure initial server/client markup agrees. Test direct URL, refresh, SPA navigation, metadata and browser console; measure bundle and layout before and after. See [sources](sources.md).
