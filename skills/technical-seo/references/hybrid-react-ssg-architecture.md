# Mandatory Hybrid React SSG + CSR architecture

## Decision contract
For React projects, pre-render indexable public routes as actual React route components at build time and hydrate in browser; use CSR for approved interactive/private application routes. This is the default mandatory project convention, not a universal ranking requirement. Existing native Next.js/Webflow rendering stays native; use approved SSR/revalidation for public routes requiring fresh/request-specific content. If an existing app cannot safely adopt SSG, report blocker and obtain explicit exception/architecture approval; do not silently migrate frameworks or rewrite application.

## Implementation plan
1. Inventory route patterns, current rendering, auth guards, data dependencies, SEO fields, canonical and publish/refresh requirements. Separate public static paths, public dynamic exceptions, CSR shell routes, API/assets and true not-found routes. Public tool landing content and editor functionality have separate boundaries where applicable, without changing approved UI.
2. Define shared route/SEO registry: id, path, renderMode, visibility, index policy, canonical, title, description, OG image, schema builder, sitemap eligibility, data source and lastmod provenance. Generate SEO metadata/sitemap from it; no duplicated independent configurations. Do not export secrets/private route instances to static artifacts.
3. Use framework/build version-compatible server renderer. React 19 static APIs `prerender` / `prerenderToNodeStream` may be used when installed versions support them. For older versions choose supported SSG integration. Use the same route tree/components and deterministic approved public props on server and client. Resolve required public data before rendering, ensure complete content, not hidden streaming fragments or loading-only shell. Escape serialized data; no auth tokens/private values.
4. Isolate browser-only editor, Monaco, WebGL, storage and animation initialization behind narrow client-only boundaries with stable accessible initial markup and appropriate lazy imports. Do not wrap all public content in a client-only gate or blanket Suspense fallback. Keep headings, FAQ answers and meaningful links in raw HTML. Preserve design, initial geometry, animations, state and responsiveness.
5. Hydrate matching server markup via supported hydrate API (e.g. hydrateRoot); mount CSR-only shell with appropriate client root. Avoid replacing pre-rendered content with empty app shell. Keep route head updates deterministic and remove stale route-specific tags on navigation. Avoid random/date/client-only values in initial render unless serialized deterministically.
6. Build exact public route outputs with actual route-specific title/description/canonical/OG/schema. Validate generated files before deploy. Configure host priority: API/assets, concrete public output, known CSR patterns, explicit 404. Test cleanUrls/trailing slash and SPA rewrite order on actual target platform. A fallback HTML file alone is insufficient for correct HTTP status.
7. Refresh public static outputs when approved CMS/content changes; use build trigger or approved revalidation, not stale metadata. Verify preview and production policy independently. Never expose private content in any SSG artifact or public data endpoint.

## Illustrative registry shape (not a production implementation)
```js
const routes = [
  { path: '/', renderMode: 'ssg', visibility: 'public',
    index: true, sitemap: true, seoKey: 'home' },
  { path: '/pricing', renderMode: 'ssg', visibility: 'public',
    index: true, sitemap: true, seoKey: 'pricing' },
  { path: '/dashboard/*', renderMode: 'csr', visibility: 'private',
    index: false, sitemap: false, seoKey: 'dashboard' }
];
// Unknown paths are not implicit successful CSR routes.
// Enforce actual authorization on server/API, regardless of render mode.
```

## Acceptance checks
- Raw HTML has equivalent actual public content, headings, crawlable links, H3 FAQs and route-specific metadata; no JS required to discover it. Test public pages, deep links, locale paths and query variants.
- Hydration logs no newly introduced errors; no flicker, hidden main content or layout regression. Compare raw/build and browser DOM head, client navigation, refresh, back/forward and unknown URL response.
- GSAP SplitText/ScrollTrigger, Lenis, Three.js, live preview, editors, responsive design and auth/billing functionality preserved where applicable. Check loading and client-only boundaries; measure bundle/performance baseline before changes.
- Verify private paths and APIs reject unauthorized access; no private HTML or sitemap entries. Test actual host HTTP status and asset/API routes. Document unresolved host limitations rather than claiming 404 or indexing verified from local files.
- No framework switch, version upgrade, publication, git action or deployment without separate approval. Reference React official static and hydration docs in [sources](sources.md).
