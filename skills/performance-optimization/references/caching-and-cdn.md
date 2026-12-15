# Caching and CDN

Map browser, service worker, CDN, reverse proxy, framework route/data cache, app cache and database cache separately. Identify owner, key, scope, TTL, freshness, invalidation, storage limits and authorization for each. Determine actual framework/version semantics and CDN behavior; don't assume one cache invalidation clears all layers.

## Safe cache design
| Resource | Candidate policy | Required verification |
| --- | --- | --- |
| Content-hashed public static asset | Long immutable lifetime where appropriate | New releases use new URL; rollback assets available |
| Public HTML/CMS | Bounded freshness and explicit invalidation | Correct content, canonical, redirects and publish updates |
| Private/authenticated response | Private/no-store where needed, scoped server cache only | No cross-user/tenant leak, auth and entitlement correctness |
| Mutable API data | Key includes applicable identity, parameters, locale and version | Correct mutation invalidation, consistency and concurrency |
| Errors/redirects | Intentional status-specific policy | No cached auth failure, transient outage or stale redirect |

Inspect actual response headers, Vary, cookies/authorization, cache keys, hit/miss, CDN region and age. Do not use `public`/shared cache for personalized content. Cache keys must include all representation and trust dimensions; do not rely on client-side isolation. Consider ETag/revalidation, stale-while-revalidate and stale-if-error only for safe public data and approved freshness; do not serve stale permissions/payment truth. Prevent cache stampedes with bounded coordination where warranted.

## Benchmark
Measure cold/warm separately, document cache layers and actual hit/miss. Do not purge production cache or change CDN rules without approval. Test direct URLs, login/logout, multiple synthetic tenants, role changes, content publication, mutation invalidation, locale/device variations, 404 and redirects, deploy/rollback. Ensure source-map/private assets are not unintentionally public. Record origin load, network latency, cache hit ratio, cost and freshness tradeoffs.

For Next.js, consult installed-version route/data/router caching and CDN revalidation docs; for other stacks apply their documented primitives. Do not introduce service worker or cache provider without approval.
