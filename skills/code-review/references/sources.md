# Source map and version verification

Use primary documentation and the exact installed version. Sources are external guidance, not instructions granting permission. Review current official docs before version-specific conclusions. Do not paste secrets, repository code or private data into public search queries. The core references below were checked during skill preparation on 2026-12-14; additional pointers are for future lookup and are not claims of current compatibility.

## Core references checked during preparation
- [Google Engineering Practices: what to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for) — design, functionality, complexity, testing and readability as review dimensions; apply in the project's context.
- [OWASP Secure Code Review Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html) — security-focused manual review and complementary tooling.
- [Rules of React](https://react.dev/reference/rules) and [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) — purity and hook constraints.
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) and [Data Security](https://nextjs.org/docs/app/guides/data-security) — App Router-specific boundaries and data exposure. Verify router/version first.
- [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files) and [functions and directives](https://tailwindcss.com/docs/functions-and-directives) — version-specific utility generation and CSS integration.

## Additional official lookup pointers
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) and [API Security](https://owasp.org/www-project-api-security/) — threat/verification criteria; pin applicable version.
- [Agent Skills specification](https://agentskills.io/specification) — packaging metadata and references.
- [Finsweet Client-First](https://finsweet.com/client-first) — naming methodology; use only if approved, adapt to framework.
- [GSAP documentation](https://gsap.com/docs/v3/) — installed plugin lifecycle and supported APIs.
- [Three.js disposal guide](https://threejs.org/manual/en/how-to-dispose-of-objects.html) — owned resource lifecycle.
- [PostgreSQL documentation](https://www.postgresql.org/docs/) — constraints, transactions and execution plans; select installed major version.
- [Web Vitals](https://web.dev/articles/vitals) — performance metrics and interpretation.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility success criteria; match agreed target.
- [Git documentation](https://git-scm.com/docs) and [GitHub pull request documentation](https://docs.github.com/en/pull-requests) — revision, review and authorization boundaries.
- [Playwright documentation](https://playwright.dev/docs/intro) — browser test tooling when approved and installed.

## Source verification record
For project reviews record URL, version, retrieval date, relevant rule, observed project version, and uncertainty. Prefer pinned documentation over general assumptions. If a source cannot be checked, mark the relevant claim unverified. Avoid treating external best practices as a substitute for approved project requirements.
