# Sources and compatibility

Official references consulted for the design of this skill. Verify the actual installed versions and current platform documentation before implementation. Links are external references, not dependencies or permission to install. Project policies and proposed timing values are authored recommendations, not vendor guarantees.

- GSAP SplitText: https://gsap.com/docs/v3/Plugins/SplitText/ — accessibility, autoSplit, onSplit (3.13+), revert and responsive animation lifecycle.
- GSAP SplitText masks: https://gsap.com/docs/v3/Plugins/SplitText/masks/ — native clipping wrappers for lines, words and chars.
- GSAP Timeline: https://gsap.com/docs/v3/GSAP/Timeline/ — position parameter, labels, nesting and control.
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/ — trigger, pin, scrub, refresh and version-dependent options.
- GSAP matchMedia: https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/ — responsive contexts and revert; introduced in 3.11.
- GSAP context: https://gsap.com/docs/v3/GSAP/gsap.context()/ — scoped collection and cleanup; introduced in 3.11.
- GSAP React integration: https://github.com/greensock/react — verify useGSAP/contextSafe/revertOnUpdate options against installed release.
- Lenis official README: https://github.com/darkroomengineering/lenis — smooth scroll ownership, RAF units and GSAP integration.
- Motion React: https://motion.dev/docs/react-animation — state animation and gestures.
- Motion layout: https://motion.dev/docs/react-layout-animations — layout and shared transitions.
- Motion presence: https://motion.dev/docs/react-animate-presence — exit lifecycle.
- Motion accessibility: https://motion.dev/docs/react-accessibility — reduced-motion configuration and custom handling.
- Performance: https://web.dev/articles/animations-guide — rendering cost, transform/opacity and profiling.
- WCAG 2.2: https://www.w3.org/TR/WCAG22/ — accessibility target and applicable criteria.
- Agent Skills format: https://agentskills.io/specification — portable frontmatter and progressive references.

## Compatibility policy
Core GSAP/plugin versions must be compatible; confirm actual runtime APIs instead of assuming latest. Verify Webflow native integrations and script placement against active project and current docs. For legacy splitters, preserve approved existing architecture and adapt deliberately. React/Motion/Lenis examples require approved installed packages. Do not automatically migrate libraries. No actual runtime verification is implied by this reference list.
