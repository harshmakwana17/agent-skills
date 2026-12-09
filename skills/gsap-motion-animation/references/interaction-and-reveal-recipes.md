# Supporting premium motion recipes

| Pattern | Technique | Quality / fallback |
|---|---|---|
| Image mask | Fixed-size media wrapper, transform child or local clip-path | Preserve aspect ratio, no layout shift; profile large clips; reduced motion show image |
| Image parallax | Restrained inner transform with safe overscan | Avoid exposed edges and mobile overdraw; no essential information tied to scroll |
| Cards / CMS list | Group-based stagger with bounded amount; local visibility trigger | Reading order, dynamic items, no huge global batch |
| Link underline | CSS scaleX or simple GSAP tween on dedicated child | Keyboard focus equivalent; visible link even when motion off |
| Magnetic button | Small pointer offset on inner decorative layer | Keep hitbox/focus fixed; fine pointer only; reset on leave/cancel; no essential pointer-follow |
| Button text swap | Two decorative text layers, stable accessible name | Mask local noninteractive spans; no duplicate accessible text |
| Custom cursor | Optional decorative pointer follower | Never hide standard cursor by default; disable touch/reduced motion; pointer-events none |
| Menu | Reversible timeline or state-driven Motion | Accessible disclosure/dialog semantics, focus and Escape; handle interrupted open/close |
| Page transitions | Coordinate route lifecycle and exit/entry | No arbitrary delay, broken back/forward or focus loss; skip on failure/reduced motion |
| SVG | Stroke drawing or scoped path/transform motion | Verify plugin/path support and avoid expensive per-frame path changes |
| Marquee | Optional continuous track with pause/stop | Respect reduced motion; avoid duplicated accessible content and keep essential info readable |
| 3D coordination | Animate owned camera/scene properties through approved integration | Three.js specialist owns render loop, disposal and fallbacks |

## Hover and state engineering
Use event delegation or component-level listeners with teardown. For hover choose `(hover: hover) and (pointer: fine)` where appropriate; focus and touch need equivalent functional feedback. Use one reversible timeline per interaction or overwrite owned tweens; on pointercancel reset. Avoid animation on layout-dependent hitbox. Never intercept clicks just to finish an effect.

## Image mask example
Use a local overflow clip wrapper with reserved aspect ratio; image inside uses transform scale. For transform-only reveal, animate an opaque cover away or inner content within the local mask. Keep image semantics/alt text. If using `clip-path: inset(...)`, measure paint cost and check browser support, test reveal on mobile, use final visible state for reduced motion. Do not add a fake preload stage for a slow image.

## Motion for React
Use `motion/react` if approved and installed, e.g. `MotionConfig reducedMotion="user"`, `AnimatePresence` for exits and `layout` for selected state changes. Keys must be stable; exit children need correct presence boundaries. Use useReducedMotion for custom decisions; global policy does not disable all opacity/color animation. Keep GSAP out of properties owned by Motion; nested wrapper can separate ownership. Use CSS for trivial transitions. Test interruptions, route changes and focus. Do not animate React state on every pointer/scroll frame.
