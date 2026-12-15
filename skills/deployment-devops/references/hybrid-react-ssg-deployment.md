# Hybrid React SSG deployment

Maintain approved Hybrid SSG + CSR architecture for React: pre-render genuine public route components with public data, hydrate the same component tree, isolate browser-only interactive components narrowly. Preserve native Next.js/Webflow architecture; use approved dynamic SSR only when required. Route registry and SEO config define public indexable routes, private app routes, redirects, APIs/assets and error handling. No private data in static output, build payload or public source maps. No duplicate metadata from shared SPA shell.

## Routing acceptance matrix
| Route | Expected response |
| --- | --- |
| Public SSG | 200, route-specific raw HTML and metadata |
| Known app route | Approved CSR shell or auth response; real server access control |
| API | Actual API status/content type, never HTML fallback |
| Static asset | Actual asset/MIME; missing asset real 404 |
| Redirect | Approved status and canonical location |
| Unknown route | Real 404 response with useful error UI |

Configure provider routing so redirect and actual static/API paths are respected before restricted application fallback. Do not blindly apply catch-all `/* -> /index.html`. Validate provider-specific clean URLs, trailing slash behavior and status with deployed HTTP requests. A client-side NotFound view returning HTTP 200 is not an actual 404. Confirm direct navigation, refresh, client navigation, JS-disabled public content, head tags, hydration console, dynamic route boundaries and no layout flicker. Inspect approved titles, descriptions, canonical, robots, sitemap, JSON-LD, FAQ H3 and OG image access. Preserve GSAP, Lenis, Three.js, editor, auth and payments. If hosting cannot satisfy route behavior, report blocker and approved alternative rather than fake pass.
