# Performance, accessibility, debugging and verification

## Performance acceptance
Set device/browser targets and agreed budgets in PERFORMANCE before implementation. Aim for smooth frame pacing on representative devices; 60 Hz has ~16.7 ms per frame, 120 Hz ~8.3 ms, but available main-thread time is lower and no FPS is guaranteed. Measure baseline vs changed work on real hardware where available; record browser/version, viewport, refresh rate, network/CPU conditions, scenario, traces and actual measurements. Distinguish lab and field data. Check Core Web Vitals (LCP/INP/CLS) using suitable evidence, not a single animation FPS number. Keep hero content and largest image fast, no forced loader or JS-required initial visibility.

Prefer transform/opacity; test paint-heavy clip/filter/mask/blur and SVG paths, especially large surfaces. Avoid layout read/write thrash (batch reads then writes), per-frame querySelector, unbounded observers, large character splits, layer proliferation, blanket will-change and uncontrolled repeat loops. Use selective preloading and lazy initialization where measured. Pause offscreen ornamental effects where possible. Avoid animating layout-critical properties every scroll frame; don't trade smoothness for broken accessibility.

## Accessibility and resilience
- Default web target WCAG 2.2 AA unless project specifies otherwise. Respect prefers-reduced-motion dynamically. Bypass large translate/scale, pin/scrub, parallax, custom cursor and smoothing for reduced motion unless a documented essential exception applies; keep final content and functionality. A shorter animation is not necessarily safe. For automatic moving content subject to pause/stop/hide criterion provide a usable control; avoid flashing. Test keyboard, focus, screen reader reading order, touch and zoom/reflow. WCAG animation-from-interactions criterion 2.3.3 is AAA, not AA; reduced motion remains a design default.
- Base document is meaningful and visible with no JS, blocked CDN, slow loading or unsupported APIs. No universal `opacity:0`, hidden body or indefinite loading overlay. Do not split interactive descendants or create duplicate accessible names. Preserve semantic headings, navigation, text selection where applicable and logical DOM order.
- Use local clipping only, preserve focus rings and avoid unintended horizontal overflow. Do not add scroll interception or prevent normal zoom. Dialog/menu animations must not defer focus restoration indefinitely or change semantics.

## Debug order
1. Reproduce with exact URL/component, motion ID, viewport, browser, motion setting, scroll position, and steps. Record baseline before changing code.
2. Check installed versions/plugin registration, console errors, target existence and duplicate initialization. Inspect timeline duration, labels, playhead, active tweens and ownership. Use dev-only markers/inspection; remove from production.
3. Check CSS transforms/transitions, clipping, containing blocks, font readiness, layout and hydration. Disable one owned effect at a time to isolate; test native scroll without Lenis. Check trigger geometry, refresh and pin ordering.
4. Profile timeline, layout/paint/composite activity, dropped frames, DOM growth and listener/trigger counts. Fix root cause (scope, scheduling, property choice, overdraw, lifecycle), not arbitrary delay or global kill. Compare traces after.
5. Re-test full sequence, reverse, interruption, mobile/reduced motion, keyboard/focus, blocked JS and route/CMS mount-unmount cycles. Test multiple heading line counts, orientation changes and slow fonts. Report what was not tested.

## Evidence matrix
Record motion ID, requirement ID, browser/device, state, expected, actual, result PASS/FAIL/BLOCKED/NOT RUN, evidence path, date and remaining risks. Include no-JS/failure, initial paint, first reveal, subsequent scroll, fast scroll, resize, font load, long copy, mobile/touch, reduced motion toggled during session, back/forward, repeated mount/unmount, menu interruption and performance comparison. Emulation is not real device evidence. Static code review is not runtime success.
