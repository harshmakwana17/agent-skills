# Performance and asset budgets

## Set budgets before coding
Budget numbers depend on content, devices and business needs. Ask for target hardware/browser and network; propose a quality ladder, record owner approval in PERFORMANCE and ANIMATIONS. Do not represent the following sample targets as universal standards or measured results.

| Metric | Example low tier | Example high tier |
|---|---:|---:|
| Scene initial compressed model + textures | <= 0.8 MB | <= 2 MB |
| Canvas pixel ratio cap | 1.0 | 1.5–2.0 |
| Target rendered triangles | <= 50k | <= 200k |
| Draw calls | <= 40 | <= 100 |
| Frame-time goal | <= 33.3 ms (30 fps) | <= 16.7 ms (60 fps) |
| Shadow/postprocessing | Off or baked | One justified shadow + limited passes |

These are negotiation starting points for a decorative hero, not guarantees; include JS/decoder/HDRI transfer bytes separately and set a total page budget. Pixel count matters more than DPR alone; large displays at DPR 2 can be costly. DPR and geometry numbers do not predict shader fill rate, bandwidth, transparency or CPU cost. If content needs more detail, revise budget explicitly.

## Quality ladder and workload
- POSTER: unsupported GPU, repeated errors, user request, unsuitable performance or reduced motion when appropriate. Essential information remains HTML.
- LOW: cap resolution/pixel count, fewer instances, simplified geometry/materials, no costly passes, baked light and static poses. MEDIUM: core interaction with bounded quality. HIGH: only measured, approved expensive effects. Do not infer hardware solely from viewport or user agent. Capability checks plus measured frame time, user preference and explicit overrides; quality hysteresis/cooldown to avoid oscillation.
- Lazy-load scene when useful; hero poster first and critical DOM assets prioritized. Preload necessary model only if justified; avoid loading all scenes, textures and decoders at startup. Use content visibility/IntersectionObserver and page visibility; do not duplicate RAF. Demand render static scenes; continuous render only active work. Handle hidden/resumed tab delta.
- Optimize geometry: remove invisible detail, simplify using silhouette tests, instance repeated meshes, merge compatible static geometry only if culling/interaction tradeoffs acceptable. Reduce material switches and draw calls; use LOD where measured. Textures: size to display, mipmaps for minification, GPU-compressed KTX2 when supported, sane anisotropy, release owned textures; geometry compression reduces transfer, not necessarily runtime triangle count. Measure decoding overhead. Avoid huge uncompressed HDRIs.
- Optimize fill: reduce render pixel count and transparent overlap, costly transmission, point sizes, shadow resolution/lights, full-screen passes and multiple canvases. Limit antialiasing/postprocessing duplication. Avoid per-frame new vectors, React state writes, expensive layout reads, forced shader recompiles or allocating new materials/geometry.

## Measurement protocol
1. Record commit/revision, build mode, browser/version, OS, actual hardware/GPU, viewport, DPR, quality tier, power/network conditions and baseline. Do not silently replace real-device evidence with emulation. Use production-like build, clean cache cold-load and warm navigation.
2. Measure asset transfer and decode/loading times, poster/usable frame, page LCP/CLS/INP if applicable. Record sample interval, interaction script and repeated runs. Inspect devtools main-thread flame charts and long tasks; measure frame time distribution (median/p95 and dropped frames) rather than a single peak FPS. renderer.info draw/triangle and resource counts are useful proxies; they are not GPU memory bytes. GPU timer query only if supported; handle disjoint results. Estimate uncompressed texture bytes with mip overhead but label estimates.
3. Test idle, intro, scroll, pointer, repeated mount/unmount, low tier and background tab. Compare before/after under same conditions. Capture visual differences. Monitor thermal throttling on real mobile over sustained use; do not promise smoothness without that evidence.
4. If budget missed, isolate CPU vs GPU vs network: disable post passes, lower render scale, simplify scene, freeze motion, compare one variable at a time. Choose smallest visual compromise; if requires changed approved behavior, route approval. Document results and residual limits. Never hide missing frames by claiming average FPS alone.
