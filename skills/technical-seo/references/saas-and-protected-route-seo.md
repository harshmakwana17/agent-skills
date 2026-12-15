# SaaS and protected route SEO

Separate public acquisition pages from private application data. Create route inventory with actual auth policy, render mode, index policy and sitemap inclusion. Public homepage/pricing/features/docs can use Hybrid SSG. Private dashboard, account, admin and project data must remain server-authorized and excluded from static public output and sitemap. CSR is not security. Public editor landing pages may pre-render meaningful content with narrow client islands; preserve approved editor UX and exact existing functionality.

- Login/register/legal policies are project-specific; example noindex for auth pages is not universal. Public documentation may require indexing; private docs must be protected. Noindex does not prevent access. Avoid leaking user identifiers, emails, token-bearing URLs or private slugs via HTML, metadata, schema, bundle, analytics and sitemap.
- Inspect direct requests, unauthenticated API calls, role restrictions, session transitions, shared-cache headers and unknown resource status. Use synthetic data in approved environment; do not bypass access controls. Ensure private redirects do not create public soft 404 loops.
- Separate public SEO config from application runtime data. Use public canonical host and approved default metadata on auth routes; prevent prior private title/data persisting on navigation. Handle public sharing as explicit authorization with revocation/removal workflow.

## Regression
Verify full sign-in/out, refresh, deep links, editor/live preview, protected/admin routes, billing/entitlements and navigation to/from public pages. Test that generated static artifacts contain no private data; record only redacted evidence. Keep route-specific policy decisions in canonical docs. Never weaken auth or RLS for crawlability.
