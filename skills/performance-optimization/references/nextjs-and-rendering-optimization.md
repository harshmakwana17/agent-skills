# Next.js and Rendering Optimization

## Architecture first
Inspect installed framework version, App/Pages Router, runtime, route registry, build output, rendering mode, server/client boundaries and caching configuration. Next.js caching behavior varies by version and features; confirm installed-version documentation. For React/Vite SSG+CSR hybrids, inspect actual prerendered HTML and hydration entry; do not apply Next-specific APIs to Vite. Preserve approved SSR/SSG/CSR architecture unless user approves a change.

## Route-specific optimization
- Map static public routes, request-dependent SSR, dynamic data, client-only authenticated surfaces and heavy interactive editors. Keep SEO-critical content, title/meta/canonical/robots/schema and meaningful HTML available in expected response; confirm exact status, redirects and 404 behavior.
- Minimize client boundaries where safe without removing hooks, animation or interactive behavior. Defer browser-only Monaco/WebGL/clipboard modules behind an appropriate client boundary, preserve approved full-screen editor and state. Verify server/client initial HTML consistency; avoid disabling SSR as a blanket fix. Loading boundaries must reserve space and not hide approved page content or introduce hydration flicker.
- Trace request waterfalls; parallelize independent data work with bounded concurrency, preserve auth dependency and business ordering. Inspect server-side data cache, request memoization, route cache, CDN, client router cache and invalidation separately. Use only documented mechanisms for installed version. Never cache personalized or protected data under shared keys; never assume framework defaults make a route private.
- Lazy-load genuinely optional components; confirm how the installed router/bundler preloads modules. Avoid eagerly pulling heavy editor dependencies through shared imports. Use production build graph and actual network request initiators. Review prefetch for bandwidth and cost; avoid universal disable/enable.
- For streaming/Suspense, measure initial and final visible content and interaction. Do not treat hidden streamed content as visible merely because it exists in HTML. Test no-JS public output when required, slow network, navigation and direct refresh.

## Verification
Compare production build outputs, per-route transferred/executed JS, request latency, rendered HTML, hydration console, SEO metadata, session/persistence, protected routes, loading states and animation lifecycle. Verify cache invalidation after mutations and public/private navigation. Avoid config change without approval. See [caching-and-cdn.md](caching-and-cdn.md) and [sources.md](sources.md).
