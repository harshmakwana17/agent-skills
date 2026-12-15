# Smoke testing and release verification

Build a project-specific matrix from approved critical paths and baseline. Execute locally/preview/staging first, production only within approved read-only or synthetic scope. Record exact URL, environment, timestamp, SHA/build/deploy ID, expected/observed behavior, evidence and PASS/FAIL/BLOCKED/NOT RUN/N/A. Confirm deployed version rather than cached prior page. Do not run real charges, messages, destructive writes or unapproved load tests. Use test accounts, sandbox and cleanup plan.

| Area | Verification |
| --- | --- |
| Public pages | Correct status, initial content, assets, direct navigation/refresh |
| Responsive/UI | Desktop/tablet/mobile, visual baseline, GSAP/Lenis/Three.js, reduced motion |
| Auth | Login/signup/logout, session, protected route, role/tenant boundaries |
| Application | Dashboard/editor, CRUD with synthetic data, persistence and errors |
| Integrations | API/database, forms, sandbox payment/webhook, test email |
| SEO | Approved metadata, canonical, sitemap/robots, schema, H3 FAQ, OG, real 404 |
| Operations | Health/readiness, logs, error rate/latency, jobs, backups and rollback |

Run applicable browser and API tests using existing tools; record browser/device and coverage. Verify no hydration errors, broken CSS/assets, new console exceptions or permission regressions. Check production-only configuration differences and cache skew. Failed critical smoke stops release recommendation; apply approved recovery only after data compatibility check. Compare telemetry during approved observation window. If tooling/access absent report incomplete verification and no success claim for untested path. Update canonical docs with actual outcome and follow-up owner.
