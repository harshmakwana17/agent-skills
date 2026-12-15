# Official References and Version Notes

Use these primary documentation resources to check installed tool versions, supported features, metric definitions and actual APIs before recommending changes. Links are starting points, not installed dependencies or proof of project compliance. Core guidance reviewed 2026-12-15. Some supporting tool documentation is listed as a lookup reference for future projects; do not infer availability. Current documentation may differ from installed version; follow the version actually in use. No long passages reproduced.

## Web metrics and browser tooling
- [Web Vitals](https://web.dev/articles/vitals) — field LCP, INP, CLS and percentile guidance.
- [Core Web Vitals threshold rationale](https://web.dev/articles/defining-core-web-vitals-thresholds) — thresholds and interpretation.
- [Optimize LCP](https://web.dev/articles/optimize-lcp) — critical path, discovery, render delay and priority.
- [Optimize INP](https://web.dev/articles/optimize-inp) — interaction breakdown and responsiveness.
- [Optimize CLS](https://web.dev/articles/optimize-cls) — shift sources and mitigation.
- [PageSpeed Insights overview](https://developers.google.com/speed/docs/insights/v5/about) — lab and field source differences.
- [Lighthouse scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) — score weighting and variability; use installed audit version.
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/overview/) — capture and diagnose real traces.
- [Chrome DevTools Performance reference](https://developer.chrome.com/docs/devtools/performance/reference) — trace settings and evidence.
- [CrUX documentation](https://developer.chrome.com/docs/crux) — eligibility, aggregation, scope.
- [web-vitals library](https://github.com/GoogleChrome/web-vitals) — optional RUM collection; requires approval.

## Frontend and rendering
- [React Profiler](https://react.dev/reference/react/Profiler) — profiling rendering and commits; check profiling build requirements.
- [React memo](https://react.dev/reference/react/memo) — selective memoization, compiler caveats.
- [React state preservation](https://react.dev/learn/preserving-and-resetting-state) — identity and behavior protection.
- [Next.js App Router production checklist](https://nextjs.org/docs/app/guides/production-checklist) and [Pages Router checklist](https://nextjs.org/docs/pages/guides/production-checklist) — select the actual router/version.
- [Next.js lazy loading](https://nextjs.org/docs/app/guides/lazy-loading) — installed-version dynamic loading constraints.
- [Next.js CDN caching](https://nextjs.org/docs/app/guides/cdn-caching) — separate CDN and server invalidation.
- [Vite documentation](https://vite.dev/guide/) — version-specific build configuration.
- [MDN HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — private/shared cache distinctions.
- [MDN Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) — directive semantics.
- [MDN responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) — responsive media selection.
- [MDN font-display](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display) — font-loading tradeoffs.

## Animation and 3D
- [GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context()/) — scoped cleanup (introduced in 3.11).
- [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) — responsive splitting, modern onSplit syntax (3.13+), accessibility and cleanup.
- [ScrollTrigger refresh](https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.refresh()/) — geometry recalculation vs update.
- [Lenis official repository](https://github.com/darkroomengineering/lenis) — current supported RAF and GSAP integration; check release tag for installed version.
- [Three.js optimizing lots of objects](https://threejs.org/manual/pages/optimize-lots-of-objects.html) — scene and draw-call tradeoffs.
- [Three.js disposing objects](https://threejs.org/manual/pages/how-to-dispose-of-objects.html) — ownership, renderer counters and GPU resource disposal.
- [Three.js documentation](https://threejs.org/docs/) — renderer/loader/device APIs; confirm installed revision.

## Data, services and verification
- [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html) and [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — use matching server version; ANALYZE executes statements.
- [Playwright documentation](https://playwright.dev/docs/intro) — browser, trace and regression checks.
- [Grafana k6 documentation](https://grafana.com/docs/k6/latest/) — authorized controlled load testing only.
- [WebPageTest documentation](https://docs.webpagetest.org/) — controlled measurement; no private URLs without consent.
- [Agent Skills specification](https://agentskills.io/specification) — portable skill structure.

Check actual availability and version for Lighthouse, PSI, DevTools, React Profiler, WebPageTest, CrUX, web-vitals, bundle analyzers, Rollup Visualizer, Playwright, k6 and engine-specific query analysis. Use existing tools first. No automatic installations or telemetry activation. Report unverified references and unavailable capabilities honestly.
