# Authoritative technical references

Use installed-version official documentation rather than assuming all features exist. These are research starting points, not instructions to install packages or access third-party services. The first group was consulted while authoring; other links are recommended further reading and should be verified when used.

## Consulted references (2026-12-14)
- [Playwright best practices](https://playwright.dev/docs/best-practices) — isolation, user-facing locators and visual comparability.
- [Playwright locators](https://playwright.dev/docs/locators) — semantic locators and retryable behavior.
- [Playwright actionability](https://playwright.dev/docs/actionability) — real interaction readiness.
- [Playwright trace viewer](https://playwright.dev/docs/trace-viewer) — diagnostic artifacts; protect sensitive content.
- [Testing Library guiding principles](https://testing-library.com/docs/guiding-principles/) and [queries](https://testing-library.com/docs/queries/about/) — user-facing assertions.
- [Vitest mocking](https://main.vitest.dev/guide/mocking.html) and [Browser Mode](https://main.vitest.dev/guide/browser/) — version-specific environment and mock behavior; main docs may describe newer versions.
- [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) — masks, re-splitting and restoration; check version (notably 3.13+ APIs).
- [Three.js cleanup](https://threejs.org/manual/pages/cleanup.html) and [resource disposal](https://threejs.org/manual/pages/how-to-dispose-of-objects.html) — explicit ownership and counter caveats.
- [W3C WAI evaluating accessibility](https://www.w3.org/WAI/test-evaluate/) and [understanding WCAG conformance](https://www.w3.org/WAI/WCAG22/Understanding/conformance) — manual plus automated assessment, scope and full processes.

## Additional official reading to verify for each project
- [Playwright browsers](https://playwright.dev/docs/browsers), [screenshots](https://playwright.dev/docs/test-snapshots), [authentication](https://playwright.dev/docs/auth), [retries](https://playwright.dev/docs/test-retries).
- [Vitest](https://vitest.dev/guide/), [Jest](https://jestjs.io/docs/getting-started), [Cypress](https://docs.cypress.io/), [MSW](https://mswjs.io/docs/), [Storybook](https://storybook.js.org/docs/).
- [Postman documentation](https://learning.postman.com/), [k6 documentation](https://grafana.com/docs/k6/latest/), [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse](https://developer.chrome.com/docs/lighthouse/), [Web Vitals](https://web.dev/articles/vitals).
- [React documentation](https://react.dev/), [Next.js testing](https://nextjs.org/docs/app/guides/testing), [GSAP documentation](https://gsap.com/docs/v3/), [Lenis](https://github.com/darkroomengineering/lenis), [Three.js](https://threejs.org/docs/).
- [Stripe testing](https://docs.stripe.com/testing), [Stripe webhooks](https://docs.stripe.com/webhooks), [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/).
- [Stryker mutation testing](https://stryker-mutator.io/), [Agent Skills specification](https://agentskills.io/specification).

No provider connectivity, test runner execution, tool installation or live environment verification was performed merely by authoring these references. Always record exact tested versions and environment in actual QA work.
