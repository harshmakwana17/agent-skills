# Three.js and resource management

Preserve the scene appearance, camera, controls, interaction, asset pipeline and renderer configuration. Inspect installed Three.js version, React Three Fiber if used, loader ownership, postprocessing and lifecycle. Refactor only the existing stack unless a migration is separately approved.

## Inventory
Map scene objects, geometry, materials, textures, render targets, controls, loaders, event listeners, resize observer, requestAnimationFrame or framework loop, context-loss handlers and GPU resource ownership. Distinguish shared/cache-owned from scene-owned resources; removing an object from a scene does not automatically release GPU resources.

## Safe extraction
- Separate scene configuration, asset loading, object creation, interaction and cleanup only where boundaries are useful. Keep creation order and dependencies, transformation hierarchy, coordinate systems, camera aspect, device pixel ratio, tone mapping, color space, exposure, lighting and shader uniforms intact.
- Preserve one owner for the frame loop. Avoid duplicate renderers, frame callbacks or controls after route changes. Preserve event target, pointer mapping, resize behavior and update ordering.
- Handle asynchronous loading completion after unmount. Use cancellation where supported or ownership/generation guards, without disposing shared assets. Keep cache identity and loader error behavior.
- Dispose owned geometries, materials, textures, render targets and applicable controls/renderer resources at their true end of life. Shared resources need explicit ownership/reference tracking; don't dispose a material or texture still used elsewhere. Remove owned listeners and observers. Do not force context loss or destroy the renderer as a generic cleanup shortcut.
- Do not change shader precision, mesh count, LOD, shadow settings or DPR in a pure refactor merely to improve measured performance. Propose optimization separately.

## Verify
Compare representative rendered frames with matching GPU/browser, viewport, device pixel ratio, camera, deterministic time and assets. Check pointer interaction, resize, scroll, load failures, context loss/recovery where safely testable, navigation/remount and repeated create/destroy. Inspect renderer.info and browser memory trends with caveats: counters may include caches and cannot alone prove absence of leaks. Report unsupported GPU profiling as NOT RUN.
