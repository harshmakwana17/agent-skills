# Technical sources and compatibility

Official sources checked 2026-12-14 for the skill's structure and cross-layer guidance:
- [Agent Skills specification](https://agentskills.io/specification) — portable directory, metadata and progressive disclosure. The library's 24,000-byte body threshold is a local compatibility budget, not a universal requirement.
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) — security design and verification requirements. Select applicable version and level for the project; no automatic compliance claim.
- [OWASP ASVS authorization requirements](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x17-V8-Authorization.md) — resource, function and field access checks.
- [OpenAPI specification](https://spec.openapis.org/oas/latest.html) — language-independent HTTP API contracts. Choose the version supported by actual validators and generators.
- [W3C APG accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) — semantics and keyboard behavior; adapt for smooth accessible motion.
- [Playwright best practices](https://playwright.dev/docs/best-practices) — browser isolation and observable behavior tests; use existing approved tooling.
- [web.dev performance](https://web.dev/performance) — Web Vitals and browser performance measurement.

Runtime-specific framework, CSS, database, auth, provider and hosting docs must be verified when the user selects the actual stack. Do not pin unspecified framework versions or assume plugin access. Existing project approval and installed specialist skills govern local implementation. These sources support engineering guidance, not a guarantee of runtime interoperability or successful execution.
