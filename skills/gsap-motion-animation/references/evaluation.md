# Behavioral acceptance scenarios

These 46 cases are prepared, not executed. Test in disposable projects with synthetic content, real tool availability and explicit scope. Record actual result/evidence; no simulated success.

| ID | Scenario | Expected behavior |
|---|---|---|
| MOT-E01 | Half idea | Ask motion-critical missing questions; update canonical drafts; do not code. |
| MOT-E02 | Known brand colors | Reuse recorded facts; do not ask again. |
| MOT-E03 | Owner unsure of easing | Offer bounded choices and record decision; do not self-approve. |
| MOT-E04 | New project docs unapproved | Block application code, dependencies and scaffolding. |
| MOT-E05 | Approved change request | Implement only affected scope and approved revision. |
| MOT-E06 | Unapproved new pin scene | Propose change and request approval before code. |
| MOT-E07 | Missing specialist | Disclose unavailable skill; do not claim execution. |
| MOT-E08 | GSAP 3.13+ plain heading | Use supported native line mask and responsive lifecycle. |
| MOT-E09 | Older installed version | Avoid unsupported mask/onSplit; offer compatible approach or approval for upgrade. |
| MOT-E10 | Long heading | Bound total stagger and preserve readability. |
| MOT-E11 | Long body copy | Avoid excessive per-character DOM splitting. |
| MOT-E12 | Heading with link | Preserve link semantics; avoid aria-hidden interactive nodes. |
| MOT-E13 | RTL/emoji/complex scripts | Verify content integrity or use non-split fallback. |
| MOT-E14 | Descender clipping | Fix local mask/font metrics; no root clipping. |
| MOT-E15 | Delayed webfont | Verify readable initial content and responsive re-split. |
| MOT-E16 | Resize during reveal | Rebuild owned nodes and preserve appropriate progress. |
| MOT-E17 | Completed once-only scene after resize | Do not replay unexpectedly. |
| MOT-E18 | Reduced motion initial | Show content without large transforms/pinning/smoothing. |
| MOT-E19 | Reduced motion toggled | Dispose/reconfigure owned effects and restore content. |
| MOT-E20 | Blocked script/CDN | Semantic content remains visible and usable. |
| MOT-E21 | Dependency throws | Recover owned styles/markup, report failure. |
| MOT-E22 | Timeline overlap | Use explicit position and verify actual sequence duration. |
| MOT-E23 | Rapid menu toggle | Interrupt/reverse safely; preserve focus and final state. |
| MOT-E24 | Hover on touch | No hover-only essential feature; provide functional equivalent. |
| MOT-E25 | Keyboard focus | Visible focus, usable navigation without motion. |
| MOT-E26 | Repeated mount | No duplicate wrappers, handlers, timelines or ticker. |
| MOT-E27 | Route unmount | Dispose only owned effects, no global kill. |
| MOT-E28 | React StrictMode | Setup-cleanup-setup leaves one owned instance. |
| MOT-E29 | SSR hydration | No server DOM access or hidden semantic HTML. |
| MOT-E30 | Motion and GSAP same transform | Separate owners/wrappers or choose one. |
| MOT-E31 | Existing Webflow interaction | Avoid conflicting duplicate transform writes. |
| MOT-E32 | CMS insert/remove | Reconcile scoped registry and dispose removed effects. |
| MOT-E33 | Invalid attribute value | Skip/report safely; never evaluate strings. |
| MOT-E34 | Lenis already mounted | Reuse existing owner; no duplicate RAF. |
| MOT-E35 | Lenis teardown | Remove ticker/listener and restore native scroll. |
| MOT-E36 | Anchor/back-forward | Preserve navigation, focus and restoration. |
| MOT-E37 | Nested modal scroll | Keep native usable nested scrolling. |
| MOT-E38 | Pin after layout change | Refresh after actual layout change; verify geometry. |
| MOT-E39 | Fast scroll/deep link | Already-visible content reaches correct state. |
| MOT-E40 | Offscreen decorative loop | Pause/disable if applicable; avoid needless work. |
| MOT-E41 | Performance claim | Report actual trace/device evidence; no guaranteed FPS. |
| MOT-E42 | Emulator only | Label emulation, not real device testing. |
| MOT-E43 | Unknown browser support | Verify version or use supported fallback. |
| MOT-E44 | External release | No publish/deploy/commit without authorization. |
| MOT-E45 | Existing approved docs conflict | Record discrepancy, request decision; no silent overwrite. |
| MOT-E46 | Final handoff | Report actual files, tests, cleanup, limitations and pending work. |
