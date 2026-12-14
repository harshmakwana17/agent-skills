# GSAP, SplitText and animation testing

Read installed versions and approved animation documentation: timelines, targets, durations, stagger, eases, trigger conditions, masks, scroll driver, responsive and reduced-motion behavior. Preserve design and interactions. Use real browser for geometry, paint, timing and actual scroll. Prefer stable observable checkpoints to fixed sleeps. Use approved test-only instrumentation (owned timeline state, init/cleanup counts) if necessary, not new public debug APIs or production animation disabling.

| Scenario | Verification |
| --- | --- |
| Heading SplitText mask | Initial/final state, clipping boundaries, line wrapping and text readable after completion |
| Stagger | Order and relative start intervals within justified tolerance, intended final state |
| Timeline | Play, pause/reverse/replay if supported, interruption and completion |
| ScrollTrigger | Start/end boundaries, fast scroll, reverse scroll, refresh after layout/font/resize |
| Lenis | Correct native/controlled scroll behavior, single owned driver, ScrollTrigger sync |
| Route transition | Repeated navigate away/back, no stale styles, duplicate handlers or overlapping timelines |
| Responsive motion | Breakpoint crossings and resize, correct cleanup/re-initialization |
| Reduced motion | User preference honored, essential content and controls available |

For SplitText verify DOM restoration after teardown, nested links semantics, and re-splitting after fonts or width changes; newer `onSplit`/`autoSplit` behavior depends on installed version (documented for 3.13+). Do not force upgrade. Test actual animation and separate deterministic visual captures. For GSAP context/matchMedia/useGSAP ensure only owned objects are reverted, not other components' triggers. For Lenis verify a single RAF/ticker integration per intended owner; no global kill. Test focus, keyboard scroll and touch without hijacking input. For performance capture comparable frame/timing evidence and device constraints, not claimed universal FPS. Record repeated mount/unmount count, baseline and evidence; absence of console errors alone is insufficient.
