# Camera choreography and real-time interaction

## Choreography contract
Separate scene layout from animation: model root holds placement, nested group holds choreography, another group holds subtle pointer response. Camera rig owns framing; control target and camera position must stay coherent. Decide one writer per local/world transform, material uniform, camera or mixer channel for each phase. For authored glTF clips use AnimationMixer with delta seconds; apply GSAP to parent group or blend controls rather than overriding the same animated bone/transform. Stop actions and uncache owned mixer roots when finished. Use quaternion slerp for arbitrary orientation interpolation; avoid Euler wrap jumps.

| Beat | Example starting time | Spatial action | DOM coordination |
|---|---:|---|---|
| Settle | 0.0s | Approved pose, poster until ready | Heading remains available |
| Reveal | 0.0–1.05s | Controlled rise/rotation into focal pose | SplitText line mask, stagger |
| Assemble | 0.25–1.35s | Segments converge to exact rest transforms | Supporting copy |
| CTA | 0.7–1.15s | Camera eases to rest | CTA reveal, usable throughout |
| Idle | after reveal | Optional subtle response, no obligatory loop | Stable readable layout |

Timings are creative starting defaults, not mandatory. Use GSAP labels and position offsets, not nested timeouts. Avoid replay on resize. Keep intro and scroll timelines separate with an explicit handoff; scroll state must be correct on deep link, reload and backward scrolling. Offer reduced-motion final pose; no long fly-through required to reach content.

## Timeline recipe (illustrative, after dependencies and gate verified)
```js
// modelMotion and cameraRig are uniquely owned groups; existing renderer owns frames.
const start = { ...modelMotion.position };
const ctx = gsap.context(() => {
  const tl = gsap.timeline({ onUpdate: requestRender });
  tl.addLabel('reveal', 0)
    .fromTo(modelMotion.position, { y: start.y - 0.35 },
      { y: start.y, duration: 1.05, ease: 'power4.out' }, 'reveal')
    .fromTo(modelMotion.rotation, { y: -0.4 },
      { y: 0, duration: 1.15, ease: 'power3.out' }, 'reveal+=0.08');
}, scopeElement);
// On teardown: ctx.revert(); also dispose only resources owned by the scene.
```
`requestRender` is the existing render owner's invalidation function (e.g. R3F invalidate in demand mode, or a bounded scheduler in vanilla), not another perpetual RAF. Rest rotation and start offsets are illustrative; use approved model orientation. If using controls, disable or hand over control ownership during cinematic camera motion; after a transition synchronize target and controls. Restore input on interruption.

## Scroll and pointer
- ScrollTrigger maps document scroll progress to normalized scene state or a paused GSAP timeline. Coordinate with installed motion skill and existing Lenis; do not add a second smooth-scroll controller or custom scroll position source. Use one refresh after meaningful layout/asset/font changes, not each frame. Pin only when content/keyboard order and mobile behavior remain usable. Clamp progress, handle reverse scroll and scroll restoration. For scrubbed motion avoid redundant smoothing that makes interaction lag.
- Pointer mapping from actual canvas bounds: x = ((clientX-left)/width)*2-1; y = -((clientY-top)/height)*2+1; ignore zero-sized/offscreen bounds. Raycast only interactive objects using correct camera; throttle expensive hit tests as needed. DOM controls should not lose clicks. Support pointer leave/cancel and keyboard/touch equivalents. Do not read global mouse as user tracking telemetry.
- Frame-independent damping: `alpha = 1 - Math.exp(-lambda * dt)`; lerp current toward clamped target; tune lambda with device tests. Reuse vectors; clamp delta after idle. Avoid applying camera orbit and pointer rotation to the same group; cap rotation, parallax and zoom. Disable motion on preference change, low tier or user pause; allow stable reset.
- Drag/orbit: use OrbitControls or a custom controller only if approved; constrain distance/polar angles, zoom and scroll behavior. Ensure touch does not trap page scroll unintentionally. Accessible buttons/sliders provide equivalent views; allow escape/reset. Do not steal focus from CTA.
