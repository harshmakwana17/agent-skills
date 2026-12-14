# Frontend architecture and component engineering

## Design for the approved stack
Keep framework-specific code and architecture consistent with installed versions and existing conventions. Research compatible official APIs before introducing a new feature. No framework upgrade or migration by default. Prefer small components with a clear reason to exist; no needless abstraction or premature microfrontend architecture.

Typical boundaries (adapt rather than impose): route/page, reusable feature components, shared UI primitives, domain data adapters, utilities, design tokens, tests. Keep business rules separate from presentation when practical. Preserve existing directory conventions and import aliases. Document component purpose, props/types, slots, variants, state, semantics, keyboard behavior, data dependencies, responsive contract and tests. Build shared primitives once; avoid copies with almost identical behavior.

## Rendering and routes
Choose CSR/SSR/SSG/hybrid according to approved content, SEO, latency, freshness, auth and hosting. Preserve meaningful server-rendered public content if required; avoid hydration mismatch, duplicate rendering and hidden content. For SSR, keep initial markup deterministic; access window/localStorage/layout measurement only in appropriate client lifecycle. Use client-only boundaries for genuinely browser-only editors/3D when necessary, not the entire page. Test direct route entry, reload, back/forward, 404, loading and error boundaries. Preserve approved URL, canonical, redirect and metadata behavior.

## State and events
Start with local state; lift only shared state. Use URL for shareable filters/routes, server cache for remote data and a shared store only for genuine cross-feature state. Avoid duplicate sources of truth and derived-state synchronization effects. Document controlled/uncontrolled component contracts. Model async status explicitly: idle, loading, success, empty, error, retry. Keep request races and component teardown safe. Cancel fetch/observers/timers where appropriate. Use stable list keys and avoid effects that merely duplicate render computation.

## CSS engineering
Honor approved plain CSS, SCSS, CSS Modules, Tailwind, component library or Webflow styles. Use appropriate scoping, logical properties, token names and responsive strategy. Avoid global overrides, unnecessary !important, layout hacks and broad transition properties. Audit hover utilities (hover:scale-*, group-hover, motion props) in reused components, especially button wrappers. If a library has a conflicting style, override narrowly or propose an accessible alternative without changing the library globally.

## Implementation slice
Map requirement IDs to components and routes; read approved design states; inspect existing code and reuse. Implement smallest testable behavior, then styles and accessibility, then integration. Keep tests close to contracts. Add only approved dependencies, update lockfile with the project's package manager and verify changes. Report file-level diff, tests and affected docs. Avoid unrelated formatting/refactoring.
