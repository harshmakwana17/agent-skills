# Accessibility, lifecycle and debugging

## Accessible and resilient experience
- Decorative canvas should be excluded from accessibility tree and non-focusable; use pointer-events:none when no input is required. Interactive scenes need meaningful DOM controls, accessible labels and keyboard/touch parity, semantic status messages and equivalent content or task path. Do not blanket aria-hide interactive controls. Maintain focus order, contrast, zoom/reflow, pointer and touch access, reduced motion and pause/stop behavior where applicable. Follow approved accessibility target (default proposed WCAG 2.2 AA); verify actual applicable success criteria rather than claiming conformance.
- Keep headline, description, navigation, forms and CTA HTML, visible with JS disabled and after renderer/model failure. Reserve canvas dimensions and show poster. On GPU unsupported or timeout/error, preserve layout and present usable alternate content. Use bounded retries; no indefinite loading loop. Respect prefers-reduced-motion including runtime changes; provide final pose/static poster, remove scroll-driven travel/parallax where needed. Do not auto-resume user-paused motion without permission.
- Handle zoom, narrow screens, orientation, viewport changes and pointer cancel; do not disable pinch zoom. Test camera framing and object bounds with responsive changes, not just canvas aspect ratio. Recompute projected safe zones after layout changes.

## Resource lifecycle checklist
- Mount idempotently. Track ownership for geometry/material/texture, skeleton and mixer, PMREM/environment, render targets/passes, controls, renderer, loader workers, observers, listeners, GSAP contexts, timers and frame callback. Share caches with explicit lifetime; disposing material does not automatically dispose its textures. On unmount stop frame callbacks and GSAP first, then controls/events/observers, owned mixer/actions, owned scene resources and renderer as appropriate. Remove owned canvas and restore DOM styles. R3F lifecycle may auto-dispose some objects; do not double-dispose or invalidate shared cache. Handle async load completing after teardown by dropping stale result and disposing uniquely owned resources.
- On context loss, stop invalid render work, switch to fallback and document restore policy. Use webglcontextlost/restored where applicable; preventDefault only when intentional restoration supported. Renderer-specific WebGPU device-loss handling differs; verify actual API. On successful restoration rebuild/revalidate necessary resources or remount safely; bounded fallback after repeated loss. Never use forceContextLoss as routine cleanup/resize workaround; test deliberate loss in isolated test environment only.
- Debug resource leakage by mount/unmount loop, count listeners/RAF ownership, renderer.info trends and heap snapshots where possible. Account for intentional caches; a nonzero count alone is not a leak. Ensure no ongoing callbacks from removed components.

## Failure diagnosis table
| Symptom | First checks | Safe fix direction |
|---|---|---|
| Blank canvas | Console, container size, context creation, camera near/far/position, layers, first frame | Isolate minimal scene; show poster; fix root cause |
| Model missing | URL/network/CORS, decoder versions, scale, bounds, normals, glTF extensions | Verify actual asset path/format; correct camera/export |
| Wrong colors | Color spaces, tone mapping, HDRI, light intensity, double conversion | Compare known swatches, correct pipeline |
| Logo mirrored or holes closed | SVG transform, fill rule, extrusion bevel, local axes | Inspect shape/holes and normalize orientation |
| Shimmer/z-fighting | Coplanar surfaces, depth range, texture mipmaps | Adjust geometry/near-far; verify aliasing |
| Slow scroll / stutter | Duplicate RAF/ticker, layout thrash, GPU passes, allocations, scroll ownership | Measure one cause at a time; avoid hiding issue |
| Camera jumps | Controls vs GSAP, Euler wrap, resize/scroll refresh | One writer; quaternion/target continuity |
| Shader fails | Actual backend, precision, missing uniforms, compilation log | Minimal compatible shader/material fallback |
| Mobile overheats | DPR/pixel count, perpetual rendering, shadows/transmission | Reduce quality; pause idle; test sustained real device |
| Navigation leak | Stale async loader, owned resource cleanup, triggers | Reproduce remount; fix only owned resources |
| Poster never clears | Asset readiness vs actual render, failure state | Transition after first usable frame; bounded error handling |

## Verification and handoff
Test all approved scene IDs, assets, angles, input methods, responsive tiers, reduced motion, loading/failure, context loss, SSR/hydration, route transitions and performance budgets. Link actual screenshot/trace/test output only if created and verified; distinguish static checks from runtime. Update TESTING, QA-CHECKLIST, PERFORMANCE, PROGRESS and known issues with exact evidence and limitations. Handoff maintenance steps, asset pipeline, ownership, rollback and unsupported tiers; no release without separate approval.
