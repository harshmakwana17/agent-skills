# Mobile and Adaptive Performance

Define representative mobile devices, browsers, viewports, DPR, thermal/power state, touch interactions, orientation, network and data constraints. A desktop CPU throttle and mobile viewport are approximations, not evidence from a real phone. Label emulated versus physical device results. Test approved breakpoints and boundaries, including small screens and landscape.

## Investigation
Capture cold/warm navigation, scroll, tap/keyboard, input, long sessions and orientation changes. Measure LCP/CLS and interaction latency, frame timing, transfer, decode, memory and thermal throttling if observable. Use a sufficiently long representative sequence to detect sustained load; avoid unsafe stress or battery drain. Compare same conditions and note background apps and refresh rate.

## Adaptive strategy
- Deliver responsive images and fonts, avoid unnecessary below-fold requests and prefetch. Respect supported user preferences such as reduced motion and data saving when available; do not assume browser APIs exist or use user-agent stereotypes.
- Preserve semantic content, primary actions, touch target accessibility, keyboard, focus and responsive layout. Avoid hiding content or features to improve mobile score. Support no-WebGL/device fallback with the approved experience.
- For 3D/motion, define approved quality tiers with measurable thresholds, hysteresis, cooldown and recovery, not constant oscillation. Cap DPR or adjust workload only within approved fidelity limits; maintain camera/interaction/scroll state and restore quality safely. Reduced motion is an accessibility requirement, not merely a performance shortcut.
- Handle dynamic viewport/keyboard, safe areas, orientation and resize without repeated forced layout or allocations. Test actual on-screen keyboard, sticky/nav menus and scroll restoration.

## Output
Device matrix with physical/emulated status, viewport, browser, network, workload, observed metrics, thermal caveat, screenshots and behavior results. Mark unavailable physical testing as BLOCKED/NOT RUN rather than passing. Report approved quality tradeoffs separately.
