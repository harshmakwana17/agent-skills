# Testing, debugging and handoff

## Test plan
Map approved requirement IDs to tests. Run existing lint/type/build/unit/component tests as relevant and authorized. Use real browser tests when supported, with actual viewport, browser/version and conditions; screenshots and visual comparisons are useful but do not establish functional behavior. Distinguish emulation, physical device, automated accessibility and manual review. Never mark a test passed because a code example looks correct.

## Interaction matrix
- Button: hover background or existing border color only; bounding dimensions and computed scale/transform stable, no new border; focus ring visible; disabled cannot activate. Inspect wrappers and library styles too.
- FAQ: open and close smooth, dynamic text measured, long content no clipping, fast repeat/reversal, single/multiple mode, keyboard and hidden links, reduced motion. Test resize while opening and route teardown.
- Navbar: desktop disclosure and mobile menu; touch, keyboard, Escape, outside click where specified, route navigation, breakpoint transition, hidden link focus, no stale overlay.
- Sidebar: approved side and overlay/push behavior, both-direction motion, rapid reversal, backdrop/focus and scroll-lock cleanup, correct non-modal behavior, resize, route/unmount and reduced motion.
- Cross-cutting: loading/error/empty/success, slow or rejected API, direct route reload, back/forward, hydration, responsive layout, text zoom, approved typography, keyboard and regression coverage.

## Debugging method
Reproduce with exact URL/state, inputs, viewport, environment and expected contract. Inspect DOM/CSS cascade, computed transforms, event/state sequence, network and console, timing/animation lifecycle, and recent diff. Form hypothesis; isolate smallest change; fix authorized root cause rather than hide symptoms. Do not add broad !important, suppress hydration warnings, mask overflow or remove functionality as a workaround. Test failure path and neighboring features; document residual risk.

## Reporting
Record exact commands and results (pass/fail/not run/blocked), relevant screenshots or traces if available, tested browser/device, requirements IDs and changed files. Record design discrepancies and owner decisions. Update actual-state docs; preserve approved baseline unless change approved. Report unresolved questions and next action. No claim of accessibility compliance, smooth FPS, pixel-perfect match or successful build unless supported. No Git commit/push/merge or deploy without separate explicit authorization.
