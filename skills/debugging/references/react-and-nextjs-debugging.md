# React and Next.js debugging

## React diagnosis
Trace event -> state transition -> render -> effect -> external system -> cleanup. Check conditional hooks, dependency identity, stale closures, mutable state, unstable keys, async ordering, unmount, duplicate subscriptions and controlled inputs. An effect rerunning is not inherently a bug. Development Strict Mode can perform an extra setup/cleanup cycle; missing cleanup must be fixed rather than disabling Strict Mode. Use functional updates/cancellation only where the causal trace warrants them. Do not blindly add memoization or omit dependencies.

## Hydration and rendering
Verify React/Next version, router and actual rendering mode. Compare raw server HTML with initial client output, including invalid nesting, random/time values, locale, browser-only APIs, injected DOM and data availability. Check whether mismatches originate in application, extension, CDN or third-party script. Keep SEO and SSR/SSG requirements; isolate genuinely client-only features rather than disabling prerender for the entire app. A hydration warning suppression is not a general fix.

## Data and routing
Trace server vs client component boundaries, server actions/route handlers, auth at data access, route params, redirect loops, loading/error boundaries and cache ownership. Confirm installed version's cache/revalidation semantics rather than applying outdated defaults. Compare direct URL, client navigation, refresh, logged-in/out and two different users. Never cache private content across tenants; do not expose secrets in serialized props or RSC payloads.

## Verification
Use the approved local production build and actual browser where available. Confirm original user journey, development remount, production behavior, rapid navigation, stale requests, error states, accessibility, SEO markup and persistence. Record actual console evidence and tests separately. Do not treat successful TypeScript compilation as proof of hydration or route behavior.

Sources: [React effects](https://react.dev/reference/react/useEffect), [Next.js hydration errors](https://nextjs.org/docs/messages/react-hydration-error).
