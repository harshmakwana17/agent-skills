# Three.js and WebGL debugging

## Isolate rendering
Pin library version, renderer type, browser/GPU capabilities, model and texture assets, scene graph, camera, lights, shader parameters, canvas dimensions and DPR. Check loader network errors, CORS, asset MIME/path, camera frustum, transforms, color space, material/shader compile messages, transparency and render ordering. Compare a minimal scene using approved local fixtures to locate whether failure belongs to assets, scene, renderer or integration. Do not replace approved artwork to hide a technical defect.

## Lifecycle and memory
Track owners of renderer, geometries, materials, textures, render targets, controls, loaders, listeners, workers and frame callbacks. Repeated mount/unmount and resize can reveal accumulating resources. Cancel owned RAF/ticker callbacks, detach owned listeners and dispose resources when their last consumer releases them. Shared caches and assets need explicit ownership; removing a mesh does not automatically free GPU resources. Disposing a material does not automatically dispose all textures. Check asynchronous loader results after unmount. Do not dispose shared resources or force context loss as a routine cleanup.

## Performance and resilience
Measure same scene, viewport, DPR, device and duration. Inspect draw calls, frame time and renderer diagnostics; renderer memory counters are not proof of zero leaks and internal caches may persist. Check context loss/restoration handling, fallback content, input and reduced-motion behavior. Limit tests to authorized environments and avoid uncontrolled GPU stress. Preserve intended interaction and visual quality unless tradeoffs approved.

## Verify
Initial load, repeat navigation, resize, asset failure, lower-capability device, pointer/touch, keyboard alternative where relevant, reduced motion, context-loss fallback in an isolated test and resource lifetime over repeated cycles. Distinguish simulated fallback from real hardware verification. Reference [Three.js disposal guide](https://threejs.org/manual/en/how-to-dispose-of-objects.html).
