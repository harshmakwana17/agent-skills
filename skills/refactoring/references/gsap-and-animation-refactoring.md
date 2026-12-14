# GSAP and animation refactoring

Treat motion as a user-facing behavior contract. Inspect actual GSAP, SplitText, ScrollTrigger, Lenis, Motion or existing engine versions, initialization points, selectors, timelines, scroll ownership and reduced-motion path. Use installed motion skill when relevant. Do not add a second motion runtime or remove premium effects to simplify code.

## Capture motion contract
Record targets, start/end styles, split granularity and mask, stagger origin/order, duration, ease, delay, timeline labels/positions, overlap, repeat/yoyo, event callbacks, trigger start/end, pin spacing, scrub, scroller, refresh order and breakpoints. Capture initial load, scrolling in both directions, navigation, resize, font loading, interruption and re-entry. Compare actual timing with baseline tolerance agreed by owner.

## Reusable motion layer
- Extract only shared motion behavior with explicit element scope, parameters and cleanup ownership. Preserve existing data attributes and selection order; do not globally query the entire document when instances need isolation.
- Use existing lifecycle pattern or version-supported scoped GSAP context/useGSAP. Revert owned contexts and SplitText instances at teardown, including custom listeners, observers and callbacks created outside tracked context. Don't assume a context automatically handles all external resources.
- SplitText mask and re-split behavior depend on version. Preserve line/word/character wrapping, font readiness, accessible text and responsive reflow. Coordinate rebuilding with owned timeline cleanup; never stack splits on already split markup or globally replace innerHTML as a workaround.
- Keep ScrollTrigger creation/refresh ordering where dependencies or pinning matter. Revert only owned triggers; avoid global killAll during local unmount. Avoid unnecessary refresh storms; measure before changing timing.
- Preserve Lenis scroll/RAF ownership and approved synchronization with ScrollTrigger. Avoid duplicate Lenis instances or simultaneous auto/manual RAF. If using ticker time conversion, verify actual API and units. Remove exactly the callbacks registered by the owner. Avoid global ticker settings changes without impact review.
- Preserve smooth FAQ, navbar and sidebar opening/closing, rapid reversal, focus and reduced-motion behavior. Do not add hover scale or lift contrary to approved UI rules.

## Verification
Test start, midpoint, end, reversals, resize, scroll positions, deep links, navigation/remount, multiple instances, reduced motion and mobile. Compare traces/screenshots/video under controlled conditions where available. Inspect trigger/listener counts and resource ownership before and after repeated mounts. A still screenshot cannot prove motion parity. No claim of smoother FPS without comparable measurements.
