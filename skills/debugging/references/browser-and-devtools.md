# Browser and DevTools debugging

## Inspect in order
1. Confirm actual route, environment, device/viewport and build; reproduce on synthetic account. Compare direct load and client navigation.
2. Console: identify first relevant error, expand stack, match source map and build revision. Separate extension noise, development warnings and cascading failures. Do not suppress errors to make the console look clean.
3. Network: inspect initiator, URL without secrets, method, status, content type, redirect chain, response shape, cache and timing. CORS failure may hide a response; compare browser policy and server logs. Never disable browser security or replay non-idempotent production requests.
4. Elements: inspect actual DOM, event target, computed style, accessibility tree, focus, scroll containers and stacking contexts. Check invisible overlays and pointer events. Temporary DevTools edits are experiments, not committed fixes.
5. Sources: use breakpoints, pause on exceptions and scope inspection in authorized local sessions. Source maps must match deployed assets. Don't paste untrusted console snippets. Application/storage: inspect only necessary metadata, not tokens or private values. Avoid clearing all storage before capturing evidence.
6. Performance: capture bounded comparable traces; inspect long tasks, layout, paint, animation frames and allocations. Heap snapshots may include sensitive values; use synthetic local sessions. Do not use production profiling without authorization.

## Verification matrix
Initial load, refresh, direct URL, back/forward, route changes, keyboard, mobile widths, reduced motion and supported browser variants. Test network failure, empty data and expired session where relevant. Separate browser behavior from backend persistence. If only screenshots are available, say interactive behavior is not verified.

Official guide: [Chrome DevTools](https://developer.chrome.com/docs/devtools/). Use available equivalents; no browser MCP or specific extension is required.
