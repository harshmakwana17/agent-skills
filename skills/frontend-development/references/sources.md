# Technical sources and portability

Owner-specific UI and discovery rules come from Harsh Makwana's instructions; they are project/skill policy, not claims that external standards mandate Work Sans or prohibit scale. The sources below support technical patterns. Re-check official version-specific docs when implementing; no library or platform is assumed installed. The skill uses the portable Agent Skills Markdown format, not a promise of identical activation across all hosts.

Sources consulted during authoring:
- Agent Skills specification: https://agentskills.io/specification — metadata and progressive disclosure.
- Google Fonts Work Sans specimen: https://fonts.google.com/specimen/Work+Sans — preferred font candidate; verify asset license/coverage before shipping.
- WAI APG Accordion: https://www.w3.org/WAI/ARIA/apg/patterns/accordion/ — disclosure semantics and keyboard interaction.
- WAI APG Disclosure: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ — show/hide controls.
- WAI disclosure navigation example: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/ — site navigation versus menu role.
- WAI APG Modal Dialog: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ — modal focus and interaction requirements.
- MDN Using CSS transitions: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using — transitions and explicit properties.
- MDN interpolate-size: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size — intrinsic-size animation; verify compatibility and fallback.
- MDN prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion — user motion preferences.
- React useEffect: https://react.dev/reference/react/useEffect — synchronization and cleanup.
- React hydrateRoot: https://react.dev/reference/react-dom/client/hydrateRoot — initial markup consistency.
- web.dev Web Vitals: https://web.dev/articles/vitals — field metrics and good thresholds.

Additional official reference entry points to consult as needed (not individually verified during packaging): https://www.w3.org/TR/WCAG22/ ; https://developer.mozilla.org/ ; https://react.dev/ ; https://nextjs.org/docs ; https://vuejs.org/guide/ ; https://svelte.dev/docs ; https://docs.astro.build/ ; https://tailwindcss.com/docs ; https://gsap.com/docs/v3/ ; https://motion.dev/docs ; https://threejs.org/docs/ ; https://university.webflow.com/ ; https://cheatsheetseries.owasp.org/ .

Behavioral tests and illustrative recipes require actual project verification. No executable code, dependencies, font binaries or permissions are included in this skill package.
