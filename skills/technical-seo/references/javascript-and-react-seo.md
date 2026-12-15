# JavaScript and React SEO

For React projects use approved Hybrid SSG + CSR policy in [architecture](hybrid-react-ssg-architecture.md). Public routes need meaningful initial HTML, not merely JS-generated head or empty app shell. Search engines vary in rendering capability; do not depend on all AI or social crawlers executing JS. Preserve React interactivity and actual route components.

## Inspect
- Confirm React/router/build versions, route registry, entrypoints, metadata ownership and hosting config. Fetch direct public routes with JS disabled; inspect actual main copy, headings, anchors, FAQs, title, description, canonical, robots, JSON-LD and social metadata. Compare rendered DOM and route navigation.
- Identify browser-only code (`window`, `document`, canvas, storage), random/time-dependent markup, server/client data drift, invalid nesting, outer Suspense hiding useful content, hydration errors, stale head and duplicate tags. Inspect console, network and build logs. Do not assume a successful build proves hydration.
- Distinguish public landing page from full-screen tool or private editor. A public tool may pre-render a useful semantic landing shell plus client-only interactive island; do not pre-render private data or change approved full-screen UX without approval.
- Ensure crawlable `href` links and correct direct navigation, reload and history behavior. Use proper status at hosting layer for unknown URLs. Do not serve search bots different substantive content or use hidden SEO text.

## Verify
Compare initial and hydrated head/content across route matrix, direct loads, navigation back/forward and auth states. Check all protected APIs remain server-authorized, no private values in HTML/build assets/sitemap. Re-run visual, GSAP/Lenis/Three.js, editor, responsive and existing functional tests. Report unsupported prerender APIs and propose version-compatible alternatives; never install framework upgrades without approval.
