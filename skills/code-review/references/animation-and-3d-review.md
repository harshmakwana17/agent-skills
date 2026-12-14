# Animation and 3D review

## Motion lifecycle
Inventory GSAP, ScrollTrigger, SplitText, Lenis, Motion and any custom frame loops; inspect actual versions and plugin setup. Identify ownership per component and route. Verify scoped selectors, initialization timing, font/layout readiness, refresh/re-split policy and teardown. Use existing GSAP context or framework integration where appropriate. Do not kill unrelated global triggers or recreate every animation on resize.

SplitText: verify installed API before reviewing `mask`, auto-splitting or callback signatures; check revert and rebuild, accessibility text, responsive line wrapping and original DOM restoration. SplitText animation references must be tied to the split lifecycle so old targets do not persist. Check route changes, font loading, resize, rapid toggles and reduced motion.

ScrollTrigger/Lenis: verify integration with one intended scroll owner, RAF/ticker ownership, refresh synchronization, scroll restoration, teardown and native scroll fallback. Check listeners/observers/timers and route remounts. Multiple instances are only a defect when ownership conflicts or resources leak; trace actual behavior. Do not remove approved motion because of an unmeasured suspicion.

## Three.js and WebGL
Check renderer, scene/camera, resize, visibility and render-loop lifecycle. Identify owned/shared geometry, materials, textures, render targets and controls; release owned resources on teardown, preserve shared assets until last consumer. Verify cancellation of loaders, event cleanup, context-loss/fallback handling, DPR bounds, asset sizes and interaction performance. No blanket disposal of shared scene resources. Review accessibility and static fallback for essential content.

## Evidence
Compare same route/scene, hardware, viewport and animation workload. Measure frame timing and memory across repeat navigation/resize if authorized. Verify no duplicate triggers/RAF or hidden focus targets after rapid reversals. Static suspicion is not a measured memory leak. Record real profiler observations and actual browser results; preserve approved heading masks, stagger, timeline and creative design in fixes.
