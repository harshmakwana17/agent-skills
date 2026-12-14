# Official references and compatibility

Use official documentation matching the installed versions; online docs can describe newer APIs. Links below were identified from official documentation on 2026-12-09. Recheck before implementation; this skill is not an API version pin or a guarantee of support. The creative recipes and proposed budgets are authored guidance, not vendor standards.

- [Three.js docs](https://threejs.org/docs/) — renderer, scene graph, geometry, SVGLoader, animation mixer, instancing, shaders and TSL/WebGPU. Confirm exact class and version before choosing APIs.
- [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) — rendering, lifecycle and renderer options.
- [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) and [KTX2Loader](https://threejs.org/docs/pages/KTX2Loader.html) — loader integrations, supported decoding and renderer support detection.
- [Material](https://threejs.org/docs/pages/Material.html) — shader customization, disposal and renderer distinctions.
- [Three.js color management](https://threejs.org/manual/pages/color-management.html) — linear working space and texture color roles.
- [Responsive design](https://threejs.org/manual/pages/responsive.html) — canvas size and resolution.
- [Disposal](https://threejs.org/manual/pages/how-to-dispose-of-objects.html) and [Cleanup](https://threejs.org/manual/pages/cleanup.html) — explicit resource lifetime.
- [React Three Fiber introduction](https://r3f.docs.pmnd.rs/getting-started/introduction), [performance pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls), [scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance) — React rendering and performance; use matching stable version documentation, not preview APIs by default.
- [Blender glTF documentation](https://docs.blender.org/manual/en/3.6/addons/import_export/scene_gltf2.html) — export considerations; select the manual for actual Blender version.
- [GSAP timeline](https://gsap.com/docs/v3/GSAP/Timeline/), [context](https://gsap.com/docs/v3/GSAP/gsap.context%28%29/) and [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) — choreography, scoped cleanup, responsive motion.
- [Webflow custom code embed](https://help.webflow.com/hc/en-us/articles/33961332238611-Custom-code-embed) and [head/body settings](https://help.webflow.com/hc/en-us/articles/33961357265299-Custom-code-in-head-and-body-tags) — integration placement and platform constraints.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility target subject to project requirements; assess applicable criteria.
- [Agent Skills specification](https://agentskills.io/specification) — portable skill structure; tool discovery and permissions differ by host.

For Lenis, Motion, Drei, Spline, Draco, Meshopt, WebGPU or glTF extensions, verify the actual installed release and official provider docs as needed. Do not infer access, license, browser support or compatibility from this reference index alone.
