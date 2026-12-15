# Next.js SEO and rendering

Inspect installed Next.js version and router (App Router or Pages Router), framework config, hosting capabilities and cache/revalidation model. Preserve approved architecture; do not retrofit custom Vite-style prerendering on native Next.js. Choose static generation for stable public routes, server rendering/revalidation for approved dynamic data, client components for required interaction. Determine actual output with build/runtime evidence rather than assumptions based on file naming.

- App Router: use version-supported Metadata APIs (static metadata or generateMetadata), metadataBase, canonical/alternates, robots, Open Graph and Twitter configuration; inspect inheritance and merge behavior. Use sitemap/robots conventions where supported. Pages Router: appropriate existing head and data-fetching APIs. Avoid duplicate manual tags.
- Enumerate public params only; handle missing records via appropriate not-found/status handling, redirects with framework-supported mechanisms. Test production HTTP status including streaming behavior and host adapters. Keep preview/draft mode protected and not indexable. Do not use static params to expose private objects.
- Keep browser-only components narrow; ensure public semantic content and metadata in initial HTML appropriate for target fetchers. Verify actual head with non-JS social clients; streaming metadata support can vary by bot and version. Preserve auth, cache isolation, client navigation and UI.

## Tests
Build approved revision, inspect static/dynamic route output, direct requests, revalidation, missing records, locale alternate URLs, metadata inheritance, structured data escaping and social card assets. Compare raw vs hydrated results. Test unauthorized requests and public cache headers. Record version, source file and actual response; if deployment not authorized, label host behavior not verified. Use [sources](sources.md) for official framework documentation.
