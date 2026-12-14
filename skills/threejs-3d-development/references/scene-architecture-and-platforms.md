# Scene architecture and platform integration

## Choose stack and ownership
| Environment | Approach |
|---|---|
| Static content / simple decorative visual | SVG, image, video or CSS before a 3D runtime |
| Webflow / vanilla HTML | Scoped Three.js module with semantic DOM, one scene mount and explicit cleanup |
| Existing React | R3F with compatible React/Three/Drei versions; use React state for UI, refs for high-frequency transforms |
| Spline | Evaluate actual supported embed/integration, load cost, accessibility, asset control and licensing; don't assume workspace or export capability |
| WebGPU | Verify target device support, installed version, renderer init and feature parity; explicit alternate render path or poster |

Do not replace an existing stack without approved tradeoffs. Keep dependencies aligned with lockfile; check peers and addons use same Three.js version. No experimental API chosen solely for novelty. For vanilla use ESM via build tool or approved pinned import map, not mixed global/import versions. Keep code modular: asset cache/loader, scene controller, camera rig, materials, animation bindings, quality controller, event lifecycle and UI state. One renderer/canvas per scene unless measured reason; avoid separate contexts for decorative cards. Shared renderer/scissor views only when complexity justified.

## Vanilla mount pattern (implementation sketch, not a standalone app)
- Mount against measured container size; choose camera aspect and projection, CSS canvas sizing versus physical drawing buffer; resize on actual container changes, ignore zero size, update projection matrix. Cap DPR and pixel count. Use a single renderer.setAnimationLoop or one RAF owner, not both. Set loop null on teardown. Use timestamp delta, not frame count; avoid unbounded catch-up. Visibility controls may pause decorative work; render a current frame on resume.
- Use explicit resource ownership registry or ref-counted shared cache. Stop timeline and input callbacks before disposal. Remove canvas only if owned. Handle WebGL context loss with fallback and restoration policy (test browser behavior); do not promise seamless restore without evidence.

## R3F patterns
- Canvas owns frame loop and resizing. useFrame inside Canvas for low-level animation with delta; do not call React setState every frame. Reuse Vector3/Quaternion/Color objects; memoize expensive geometry/material when appropriate. Use demand frameloop for mostly static scenes; external GSAP mutations need invalidate on update. Continuous shaders/idle motion need appropriate scheduling, not perpetual invalidation when paused.
- useGLTF/useLoader cache may share assets. Distinguish framework disposal from manually managed resources and shared cache; do not indiscriminately dispose scene on each route. If opting out of auto disposal, establish owner and release policy. useThree and Drei controls should have clear camera ownership. Use Suspense for asset loading with DOM poster and error boundary outside Canvas. Test StrictMode remount and navigation.
- SSR/SSG: keep semantic page and CTA server-rendered. Load canvas client-side through framework-supported boundary; avoid window/document during SSR and hydration mismatch. Reserve layout size before client mount. Do not turn entire page client-only just for a decorative scene.

## Webflow integration
Use native Webflow layout, CMS and accessibility where appropriate. Use Client-First classes/variables and a scoped container such as .hero_visual or approved data attributes. Put structural placeholder/poster in Designer or approved Embed; load pinned module in page/site custom code or hosted bundle where supported. Document exact placement and page scope. Verify plan permissions, CSP/CORS, asset URLs, preview vs published/staging behavior and duplicate script init. Do not publish or install integration without authorization. Avoid raw CMS strings injected as shader/HTML/JS; validate asset IDs and allowlisted origins. Support CMS/repeated elements through mount registry and shared resources; no uncontrolled renderer per card.

## State and failure model
UNINITIALIZED -> LOADING -> READY -> PAUSED/LOW_QUALITY; ERROR/UNSUPPORTED -> POSTER; DISPOSED terminal. Poster stays visible until first usable frame. Keep UI accessible in all states, preserve scroll/layout; allow explicit retry with bounded attempts if approved. Never block the whole page for decorative scene. Track renderer readiness, asset readiness, motion state and route ownership independently.
