# Standards and official technical sources

Reference priority: normative WCAG version selected by the project, then authoritative explanatory guidance and installed-version documentation. Reviewed key WCAG/WCAG-EM/APG, SplitText and Playwright guidance on 2026-12-15. Other official documentation entry points below are version-specific research routes; check current contents and installed capabilities before implementation. Do not claim these links prove project conformance.

## Normative standards and evaluation
- W3C WCAG 2.2 Recommendation: https://www.w3.org/TR/WCAG22/ — normative success criteria, definitions and conformance requirements.
- W3C WCAG 2.1: https://www.w3.org/TR/WCAG21/ — use when selected/required by project.
- Understanding WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/ — informative intent, exceptions, examples and techniques.
- W3C WCAG-EM 2.0: https://www.w3.org/TR/WCAG-EM/ — W3C Group Note, published July 2026, evaluation method; not a normative criterion or certification.
- W3C evaluation overview: https://www.w3.org/WAI/test-evaluate/ — tools and human evaluation.
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/ — semantics and states; verify applicable version.
- Accessible Name and Description Computation: https://www.w3.org/TR/accname-1.2/ — computed names/descriptions; verify status/version.
- APG: https://www.w3.org/WAI/ARIA/apg/ — informative patterns, keyboard behavior and examples.
- APG keyboard interface: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/ — native and custom widget operation.
- WAI image tutorial: https://www.w3.org/WAI/tutorials/images/ — purpose-based alternatives.
- WAI forms tutorial: https://www.w3.org/WAI/tutorials/forms/ — labels, grouping, validation and notifications.
- WAI media accessibility: https://www.w3.org/WAI/media/av/ — audio/video requirements and production guidance.

## Framework, design and motion references
- React useId: https://react.dev/reference/react/useId — label relationships and hydration-safe IDs.
- Next.js accessibility: https://nextjs.org/docs/architecture/accessibility — route announcements and framework guidance; check router and version.
- MDN prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — media query behavior.
- MDN forced-colors: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors — user color preferences.
- GSAP SplitText: https://gsap.com/docs/v3/Plugins/SplitText/ — generated ARIA, nested content caveats and lifecycle.
- GSAP matchMedia: https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/ — scoped conditions and cleanup.
- Lenis: https://github.com/darkroomengineering/lenis — installed-version scroll configuration.
- Three.js documentation: https://threejs.org/docs/ — rendering API; WCAG and semantic alternative guidance still applies.
- Tailwind CSS documentation: https://tailwindcss.com/docs — inspect project version for focus/motion variants.
- Webflow University: https://university.webflow.com/ — inspect current native accessibility and CMS functionality before recommending changes.
- Finsweet Client-First: https://finsweet.com/client-first — selected naming system only.

## Testing tool entry points
- Playwright accessibility tests: https://playwright.dev/docs/accessibility-testing — axe integration and limits of automation.
- axe-core: https://github.com/dequelabs/axe-core — rule coverage/configuration; review installed version.
- Lighthouse accessibility scoring: https://developer.chrome.com/docs/lighthouse/accessibility/scoring — weighted automated score, not conformance.
- WAVE: https://wave.webaim.org/ — visual evaluation; do not share private URLs without approval.
- Accessibility Insights: https://accessibilityinsights.io/ — guided tests and automated checks.
- NVDA: https://www.nvaccess.org/ — actual Windows screen reader.
- JAWS: https://www.freedomscientific.com/products/software/jaws/ — actual Windows screen reader.
- VoiceOver user guide: https://support.apple.com/guide/voiceover/welcome/mac — actual Apple assistive technology.
- TalkBack help: https://support.google.com/accessibility/android/ — actual Android assistive technology.

These references inform investigation and verification. No browser, AT, scanner, package, external service or CI workflow is installed or executed by the bundle itself. Use explicit user approval and actual evidence.
