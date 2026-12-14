# GSAP and animation debugging

## Inventory and causal checks
Identify installed GSAP/plugin versions, registration, selectors, animation owner, route lifecycle, context, timelines, ScrollTriggers, SplitText, Lenis and RAF drivers. Trace initial load, font readiness, element measurement, navigation, resize, visibility changes and unmount. Check whether multiple drivers update the same properties, stale targets remain or refresh occurs before layout settles. Use scoped local diagnostics; never globally kill all ScrollTriggers to fix one component.

## SplitText and smooth stagger
Preserve approved text mask, duration, easing, stagger and layout. Check line wrappers, overflow clipping, original semantic text, fonts, line widths and resize. For supported GSAP versions (3.13+), assess autoSplit/onSplit and native mask options; return an animation from onSplit when appropriate for managed re-split lifecycle. For older versions use compatible scoped wrappers/cleanup; do not upgrade without approval. Revert SplitText when restoring original DOM. Avoid re-splitting already split nodes or mixing React-owned DOM with uncontrolled mutations without lifecycle boundaries.

## Scroll and navigation
Check ScrollTrigger scroller identity, refresh scheduling, pin spacing, transforms and layout mutations. Verify only intended Lenis/RAF/ticker driver is active, callback ownership and matching removal. Do not add delays as a substitute for deterministic readiness. Use scoped GSAP context/revert or approved framework integration; handle asynchronously created animations and listeners separately where necessary. Respect reduced motion and keep content visible on failure.

## Verify
Original visual direction, first paint, repeat route navigation, resize across lines, font loading, repeated mount/unmount, scroll forward/back, mobile touch, reduced motion and keyboard. Compare counts/ownership of live instances rather than assuming zero global triggers. Record browser evidence and cleanup results. See [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/).
