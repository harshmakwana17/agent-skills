# Art direction and discovery

## Interview and decision tracking
Read approved brand and project context first. Ask only relevant unanswered questions, in small rounds (typically 3–5). Prioritize purpose and asset rights before detailed lighting decisions. Record Q-ID, affected document paths, answer/source, status, blocking scope and dependencies in DECISIONS. Update authorized drafts after every response. If owner has no preference, offer grounded choices with visual, cost and accessibility tradeoffs; ask for selection or explicit delegation.

| Decision | Example question | Canonical document |
|---|---|---|
| Purpose | Is 3D decorative, a product viewer, interactive storytelling or required functionality? | PRD, DESIGN |
| Identity | Can you provide approved vector logo and exact colors? | BRAND-KIT, ASSETS, COLORS |
| Geometry | Exact extrusion, abstract interpretation or supplied model? How many objects? | ASSETS, COMPONENTS |
| Look | Brushed metal, ceramic, glass, soft matte, emissive? Which references and rights? | DESIGN, STYLE-GUIDE |
| Camera | Fixed hero framing, orbit, scroll dolly, or section transitions? | ANIMATIONS |
| Input | Pointer, touch, keyboard, drag, scroll, or passive? | USER-FLOW, ACCESSIBILITY |
| Runtime | Vanilla Three.js, existing React/R3F, Webflow, Spline? | ARCHITECTURE, DEPENDENCIES |
| Constraints | Target devices, GPU tiers, network, page speed and asset budget? | PERFORMANCE, RESPONSIVE |
| Fallback | Approved static poster, reduced motion, low quality and load failure behavior? | ASSETS, ACCESSIBILITY |
| Release | Hosting, CORS, CSP, allowed asset origins and maintenance owner? | DEPLOY, SECURITY |

## Creative direction
- Establish a visual narrative: first impression, reveal, response, rest. Define what the viewer should notice first and what the CTA must do. Leave negative space for DOM headings and buttons.
- Choose a single hero motif and coherent material family. Avoid default torus knots, gratuitous particles, excessive bloom, random abstract blobs, perpetual rotation and copied award-site layouts without a project rationale.
- Offer concept A (sculptural brand mark, controlled rim light), B (modular pieces assemble into approved mark), C (abstract product or spatial material exploration) when appropriate. For a logo-derived sculpture preserve silhouette and holes; abstract derivatives need separate approval. Specify exact number and role of pieces rather than random filler objects.
- Use storyboards: time/scroll progress, camera position/target, model transform, material change, DOM headline/CTA, interaction availability, transition and resting state. Compare silhouettes from front, side and oblique views; avoid camera clipping or excessive perspective distortion.
- Premium motion: ease into stillness, make movements intentional and layered, coordinate heading line-mask timing with model beats via shared labels, allow readable pauses. No mandatory loading show or long animation before access.
- Evaluate tradeoffs: live 3D vs optimized pre-rendered video/poster; make mobile and reduced-motion options first-class. If a real preview is unavailable, label the concept as a written specification, not a rendered model.
