# Next.js and rendering review

## Version and architecture first
Inspect installed Next.js and React versions, App Router vs Pages Router, runtime, rendering mode and cache configuration. Confirm intended public SSR/SSG/CSR/hybrid routes and private authenticated areas. Do not apply App Router-specific rules to Pages Router or assume default cache behavior from a different version.

## Review checks
- Inspect server/client module boundaries. Browser APIs belong in safe client execution; server-only secrets and privileged data access must not enter client modules, serialized props, RSC payloads, HTML, logs or source maps. Inspect imports and actual built output where possible. Mark client boundaries no broader than necessary but do not force migration.
- Server actions, route handlers and API routes are externally reachable boundaries: validate input, enforce authentication and resource authorization close to the operation. Middleware/proxy and UI hiding are not substitutes. Inspect redirect handling, callback validation and session revocation.
- Check static generation and request-time rendering: nondeterministic values, dates/time zones, random IDs, browser-only state, invalid HTML nesting, conditional data and hydration consistency. Compare initial source and hydrated DOM. Do not suppress hydration warnings or turn entire route client-only to conceal defects.
- Trace caching/revalidation, data access scope, tags/keys, user/tenant context and response headers. Avoid caching personalized responses across identities. Confirm invalidation after mutations and handling of navigation, hard refresh and direct links. Verify actual runtime/version semantics before suggesting cache flags.
- Public routes: metadata, canonicals, structured data, sitemap/robots consistency, real HTTP status and correct not-found behavior. Private routes: access enforcement, appropriate indexing policy and no sensitive metadata. Preserve approved titles and descriptions.

## Verification matrix
Check fresh navigation, direct URL, refresh, public/anonymous/authenticated access, expired session, alternate tenant, missing route, build/prerender and browser console. Compare same baseline/build config. Use production-like local or staging builds when authorized. Distinguish source HTML from hydrated DOM and build success from deployed behavior. If browser or build is unavailable, report not verified rather than infer successful rendering.
