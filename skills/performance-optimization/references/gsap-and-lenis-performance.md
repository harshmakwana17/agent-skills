# GSAP and Lenis Performance

Inspect installed versions and actual initialization: GSAP contexts, useGSAP, SplitText, ScrollTrigger, Lenis/Motion integration, route transitions, observers, resize listeners and all RAF drivers. Record approved timing/easing/stagger, masks, triggers, pinning, scroll behavior, reduced-motion and interactive states before changes. Do not remove premium animations for a score.

## Diagnosis
Capture scroll and repeated route navigation traces with frame times, long tasks, layout/paint, active timeline/trigger counts and memory trends. Check for duplicated plugin registration, listeners, RAF loops, resize-triggered refresh storms, repeated geometry reads, uncontrolled SplitText rebuilds and hidden work. Measure on mobile and desktop; distinguish CPU vs GPU pressure. Pin positions and smooth-scroll coordinate systems must remain consistent.

## Optimization
- Scope animations to their owner using installed-version lifecycle APIs (GSAP context/revert, matchMedia or useGSAP where applicable). Cleanup only owned timelines, triggers, listeners and observers; do not kill unrelated global animations. Respect component remounts and Strict Mode. Reuse valid instances when appropriate, but avoid stale state.
- SplitText: measure generated nodes and actual line requirements; split only needed words/lines/chars. Preserve accessible text and mask semantics. Coordinate font and responsive layout readiness. `autoSplit`/`onSplit` behavior is version-dependent (modern syntax added in 3.13); verify installed docs and return/revert animation appropriately. Avoid duplicate wrappers; revert original DOM on cleanup. No arbitrary timeout as a universal fix.
- ScrollTrigger: inspect trigger measurements and pin spacers; batch deliberate refresh after layout/font/content changes, not each frame. Refresh recalculates geometry; update is not a substitute for refresh. Preserve scrub, callbacks, start/end, resize and navigation behavior.
- Lenis: choose one coordinated driver per active instance. If using GSAP ticker, verify documented seconds-to-milliseconds conversion for `lenis.raf`; disable competing auto RAF only if configuration supports it; unregister the exact callback and destroy owned instance on teardown. Preserve native scroll and keyboard/anchor behavior. Do not globally change ticker lag smoothing without considering other animations and approval.
- Pause work only where it is safe (e.g., invisible decorative rendering), restore correct progress and interaction on resume, respect visibility and reduced-motion preferences. Lazy initialization must not delay critical content or leave hidden state. Profile any compositor/layer changes.

## Regression checks
Test first load, route return, rapid resize, orientation/font load, scroll restore, pinning, trigger refresh, repeated mount/unmount, reduced motion, touch, keyboard and actual animation timing. Compare frame distribution and lifecycle/resource counts after repeated cycles, not only a screenshot. See [sources.md](sources.md).
