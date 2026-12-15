# Three.js and WebGL Performance

Inventory installed Three.js version, renderer/WebGL capabilities, React Three Fiber if present, canvas size/DPR, scenes, lights/shadows, materials, textures, meshes, draw calls, post-processing, animation loop, asset loaders and ownership. Preserve approved shape, camera, lighting, motion, pointer/scroll interaction and responsive fallback. Do not silently reduce quality or remove scenes.

## Profile before changing
Measure actual frame-time distribution, main-thread work, rendering stats (`renderer.info` when available), draw calls, triangles, textures/geometries, shader compilation, GPU time where supported, load/decode time and memory trends. `renderer.info` is not exact GPU byte accounting; internal cached resources may persist. Use consistent scene/camera/quality/device and repeated navigation; account for shader warmup separately. Test context-loss handling only in approved isolated environment.

## Optimization candidates
- Combine static compatible geometry or use instancing when it reduces measured draw calls; preserve per-object materials, transforms, picking, culling, shadows and accessibility alternatives. Merging can increase overdraw or reduce culling efficiency. Compare actual GPU/CPU cost, not draw calls alone.
- Use appropriately sized textures, mipmaps and supported compressed formats (e.g., KTX2) with proper color space, normal map and alpha handling. Consider GLTF/GLB geometry compression (e.g., Draco/Meshopt when supported) against decode CPU and loader cost. Keep original assets, validate normals, lighting, animation rig and visual fidelity.
- Profile overdraw, transparent layers, expensive shader branches, shadow maps, render targets and post-processing passes. Tune only approved parameters; avoid shader simplifications that alter intended brand effect. Use frustum culling and scene hierarchy appropriate to actual workload.
- Consider DPR cap, adaptive quality tiers, frame-rate limits or on-demand rendering only with approved UX, hysteresis and restoration. Avoid reallocating targets every frame; handle resize and device changes. Do not freeze continuous animation or user controls accidentally. Coordinate RAF/ticker with scroll and interaction.
- Dispose owned geometries, materials, textures, render targets, controls, listeners and renderer resources when no longer used. Removing a mesh does not free its GPU allocations. Shared assets need reference ownership; never dispose still-used textures. Cancel loaders or ignore stale completion and clean up created resources. Close owned image bitmaps when appropriate. Stop loop on teardown.

## Acceptance
Measure same camera path, interaction and quality; compare frame-time percentiles, memory trend, asset transfer/decode and visual reference. Test route return, resize, low-end mobile, fallback/context recovery, pointer/scroll, keyboard/reduced motion and repeated mounting. No fabricated FPS target or unsupported WebGL guarantee. See [sources.md](sources.md).
