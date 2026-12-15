# Redirects and HTTP status

## Rules
200 only for real successful content; 301/308 for approved permanent URL moves; 302/307 for temporary changes according to method/semantics. 404 for unknown or missing resources, 410 for deliberately gone where appropriate. Authentication/authorization use appropriate 401/403 or approved sign-in flow; do not return private content with a decorative 404. 5xx represents server errors. A client-side Not Found component alone does not guarantee actual HTTP 404.

## Mapping and host behavior
- Inventory legacy URLs using approved sitemap/analytics/redirects and known links. Map each to closest relevant successor with rationale or correct removal status. Do not blanket redirect unrelated missing pages to homepage. Avoid chains, loops, ambiguous wildcard order and redirects that swallow assets, APIs or auth callbacks.
- Preserve meaningful query values, URL encoding and functional callback parameters; avoid leaking tokens or allowing open redirect. Use explicit host rules for HTTPS, preferred domain and path policy. Test method preservation for API-related redirects with security skill.
- For SPA deployment, serve known public pre-render outputs first; route only known CSR prefixes to shell with auth controls; keep assets/API/platform routes intact. Unknown URLs must return real 404 via supported host route rules/server handling, not universal 200 SPA fallback. Verify platform capabilities before configuring rewrites.

## Tests
For each mapping record request path, expected/actual status sequence, location, final status and canonical; validate desktop/mobile, slash variants, encoded paths, query behavior, loop detection and unknown route. Use actual HTTP GET as well as browser checks. Do not claim 404 from screen appearance. Approve migration mapping, backup/rollback and release before applying. Verify after deployment only when authorized.
