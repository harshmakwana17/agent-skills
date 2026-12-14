# React and Next.js refactoring

Inspect installed React/Next versions, router type, rendering strategy, strict mode, Suspense boundaries, server/client modules, route configuration and existing data/cache ownership. Do not migrate Pages Router to App Router or change SSR/SSG/CSR as incidental cleanup.

## React
- React state depends on component type, position and key. Keep identity stable when extracting/moving children; explicitly verify form drafts, selection, open menus, scroll restoration and focus. Avoid defining component types inside other component renders.
- Extract a custom hook for repeated stateful logic only when dependencies and lifecycle align. Hook reuse shares logic, not a single state instance. Preserve hook order and call rules. Test stale closures, subscriptions, aborts, cleanup and Strict Mode remount behavior.
- Keep state local unless real shared ownership requires lifting. Do not change derived state timing, context value shape, reducer semantics or provider order without checking all consumers. Preserve loading/error transitions and race handling.
- Memoization is not a default cleanup step. Profile suspected bottlenecks; preserve reference identity where consumers depend on it. Do not change dependency arrays or suppress lint merely to eliminate rerenders.
- Preserve ref forwarding, imperative handles and event propagation. Verify framework version-specific ref conventions rather than blindly replacing existing patterns.

## Next.js
- Keep server-only credentials and data access out of client module graphs. A client boundary affects imported descendants; avoid moving a server module behind an unnecessary client directive. Preserve serializable props and existing server action authorization.
- Keep route filenames, layouts, nested loading/error boundaries, route handlers, metadata, params and dynamic behavior. Confirm framework conventions for actual version. Preserve direct requests, navigation, 404, redirects and response headers.
- Preserve cache behavior, tags, revalidation, request-scoped data and private/public isolation; defaults vary across versions. Test different accounts and stale-data scenarios. Avoid switching caching merely to simplify a service.
- Preserve server-rendered HTML and hydration; keep browser-only libraries within existing appropriate boundaries. Do not disable SSR to hide a mismatch. Verify pre-rendered content, client hydration and navigation without console errors.

## Test matrix
| Area | Baseline and post-change |
| --- | --- |
| Component identity | initial mount, controlled input, key switch, navigation, remount |
| Effect lifetime | subscribe/unsubscribe, abort, Strict Mode, async completion |
| Routes | direct, reload, internal link, missing route, protected route |
| Server/client | build, client bundle exposure review, hydration, denied action |
| Caching | cold/warm request, revalidation, per-user isolation |

Use official docs corresponding to installed version; see [sources.md](sources.md). Do not claim runtime verification if browser/server tooling is unavailable.
