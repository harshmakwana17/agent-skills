# Technical references

Use primary documentation matching installed versions. These links support general methodology and examples; they do not authorize edits, dependencies, platform migration, external calls or production actions. Recheck provider/framework documentation when implementing a version-sensitive change. No specific version is mandated by this skill.

Verified reference pages during authoring (2026-12-14):
- Martin Fowler, [Refactoring](https://refactoring.com/) — distinguish structural improvements from changes in observable behavior.
- React, [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) — component position, type and key affect state identity.
- React, [Reusing logic with custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) — reuse stateful logic, not implicitly shared state.
- React, [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) — call order and allowed call sites.
- Next.js, [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — module boundaries and composition. Match App Router guidance only to applicable project/version.
- Next.js, [Authentication](https://nextjs.org/docs/app/guides/authentication) — server-side checks at protected entrypoints.
- GSAP, [context](https://gsap.com/docs/v3/GSAP/gsap.context%28%29/) — scoped animation tracking and reversion.
- GSAP, [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) — splitting and version-specific lifecycle; verify mask/re-splitting APIs in installed version.
- GSAP, [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) — scoped responsive animation conditions and cleanup.
- Three.js, [Cleanup](https://threejs.org/manual/pages/cleanup.html) — explicit disposal and resource lifetime.
- Playwright, [PageAssertions](https://playwright.dev/docs/api/class-pageassertions) — screenshot and page assertions with the supported runner.
- Playwright, [Tracing](https://playwright.dev/docs/api/class-tracing) — trace capabilities and limitations.

Additional official starting points to verify at implementation time:
- [Agent Skills specification](https://agentskills.io/specification) — portable skill format.
- [Tailwind CSS documentation](https://tailwindcss.com/docs) — select version-specific configuration and class detection guidance.
- [Finsweet Client-First](https://finsweet.com/client-first) — applicable only when approved.
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — type system and version-specific compiler features.
- [Git documentation](https://git-scm.com/docs) — inspect command semantics and use Git & GitHub skill for authorization.
- [OWASP Code Review Guide](https://owasp.org/www-project-code-review-guide/) — security review; escalate specialized findings.
- [PostgreSQL documentation](https://www.postgresql.org/docs/) — query, transaction and isolation behavior for relevant database versions.
