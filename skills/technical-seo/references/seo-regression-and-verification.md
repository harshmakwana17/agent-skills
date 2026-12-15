# SEO regression and verification

Compare approved baseline and candidate revision with identical route coverage where practical. Structural/build pass alone is not SEO, indexing or behavioral proof. Run actual available tests only when authorized; inspect commands and effects first.

## Verification matrix
- Initial HTTP: public 200, redirect mappings, canonical host/slash, true unknown 404, assets and APIs correct; check actual host, not rendered label. Record headers and chain.
- Raw HTML: main semantic content, primary H1, H2 FAQ + H3 questions, real links, title separator and max 59 for new/approved titles, unique quality descriptions, canonical, robots, OG dimensions/alt, JSON-LD and locale alternates. Check single effective metadata, exact approved values, no hidden loading shell.
- Browser: hydration parity, direct/reload/back/forward and client route changes, no stale head, errors, layout shifts or unexpected flashes. Test responsive UI, GSAP, Lenis, Three.js, editor, forms and auth/billing when applicable. No private data in static artifacts, sitemap, logs or public cache.
- Discovery: compare sitemap and registry, robots policy, internal links, schema validity and actual current feature eligibility. For live preview cards, validate actual image and platform result when possible; unknown display not passed. For indexing/citations, observe only real provider evidence after authorized release.

## Results
Use PASS/FAIL/BLOCKED/NOT RUN/N/A (reason required), environment, command/tool, timestamp, expected/actual, sanitized evidence and affected scope. Track pre-existing versus introduced regressions. For failed required checks, propose fix/rollback and reapproval before release. For unsupported host or inaccessible external data, disclose limitation. Synchronize affected canonical docs only when approved; no automatic commits, merge, deployment, CI gate or submission. Never promise rankings or certify from a score.
