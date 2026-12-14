# Premium creative recipes

These are scene specifications to adapt to approved project direction, not mandatory effects or complete apps. Do not ship all recipes together. Prefer one main visual and supporting micro-interactions.

## 1. Logo sculpture hero
- Input: approved SVG or model, exact silhouette, target dimensions, material swatches, backdrop. Build a closed extruded shape or DCC-authored mesh with controlled bevels. Use parent group for assembly, motion group for reveal, child group for pointer response.
- Compose an oblique three-quarter view with frontal resting variant that reads as the brand. Environment reflection plus soft key/rim reveals edges; leave copy-safe negative space. Intro moves from slight offset to stable pose coordinated with masked heading lines.
- Desktop: subtle mouse tilt or one scroll phase. Mobile: tighter camera or same approved poster, no essential info hidden. Acceptance: recognizable logo from frontal view, no clipped bevel/hole, no visible geometry seams, CTA clickable, stable first frame, no duplicate loops.

## 2. Three-piece abstract brand choreography
- Use three approved derivative shapes that share the brand's geometry, not three random primitives. Document IDs, original curves, individual pivots, hierarchy, rest transforms and distinct narrative roles. If pieces assemble into a logo, confirm precise target transforms and gaps.
- Story: foreground mark establishes identity; secondary form enters with a controlled offset; third form completes balance or assembly. Stagger beats with overlapping timeline labels. Use depth, scale and light for hierarchy, not continuous fast spin.
- Keep hero heading and button on DOM layer; ensure readable overlay at all timeline states. Test scroll from arbitrary positions and viewport changes. Reduced motion uses final arrangement.

## 3. Product showcase / configurator
Use approved product model and dimension data; avoid invented engineering accuracy. Camera presets for front/side/detail; use stable target and bounded orbit. Material variants map to approved catalog values; update DOM selection and price only from actual project data. Use keyboard/touch controls and poster with equivalent product details. Load variants on demand, reuse shared geometry and verify material instance ownership.

## 4. Procedural sculpture / soft deformation
Use low-complexity parametric forms, curve/surface geometry or a verified shader with bounded displacement and stable normals. Define exact seed and parameter ranges for repeatability. Prefer easing and slow phase shifts over random per-frame noise. Profile tessellation and shader cost. Static shape is fallback. Keep origin and scale consistent; avoid clipping during deformation.

## 5. Particles / point cloud reveal
Use Points/BufferGeometry or instanced meshes depending on required look. Precompute seeded positions and targets, update buffers/uniforms without per-frame object allocation. Use modest counts at baseline; budget based on actual overdraw and fragment cost. Interpolate between approved shapes with uProgress owned by one timeline. Keep particle system decorative, do not obscure content or flash. Lower particle count and DPR by tier; poster for reduced motion if appropriate.

## 6. Shader background / gradient field
Choose restrained palette from approved tokens, simple UV gradient/noise/ripple shader, bounded cursor response. Full-screen shader fill-rate can be expensive: reduce render scale or use CSS gradient when adequate. Pause when hidden. No canvas input capture behind buttons. Keep text contrast on every frame; fallback CSS color/gradient.

## 7. Scroll-based spatial story
Define discrete sections and corresponding camera/model poses. Use HTML sections as content and natural scroll, with optional sticky canvas; preserve anchor navigation and focus. Map section progress to explicit scene state. Do not pin the full page unnecessarily. On mobile simplify scene transitions or replace with stills. Verify forward/backward scroll, refresh mid-page and resize.

## 8. Glass/metal hero with controlled post effects
Use verified PBR and environment maps first. Add transmission, selective bloom, DOF or other passes only when look needs them and the renderer supports them. Compare with passes disabled. Keep text outside effects pipeline. Low quality removes expensive passes before changing core silhouette. Capture evidence of performance and visual parity.

## 9. WebGL image transition / portfolio gallery
Use licensed responsive images, correct aspect and texture color space, UV-cover transform and bounded displacement/reveal. Preload only next necessary texture; do not convert all gallery images into full-resolution GPU textures at once. DOM links/cards remain functional and accessible, with CSS transition or plain image fallback. Dispose evicted owned textures; test rapid navigation and failed fetch.
