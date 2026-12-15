# Memory and Resource Management

Distinguish high but stable memory, cache warmup, garbage collection variation and a genuine retained-resource leak. Record environment, version, route/state, operation sequence, heap/renderer stats and measurement overhead. Use synthetic data; heap snapshots and traces can contain private content, tokens and user input, so restrict storage and redact exports.

## Diagnose
1. Record baseline after comparable initialization; repeat navigation, open/close modal, editor session, animation mount/unmount or file preview using controlled fixtures. Observe heap trend after comparable idle/GC conditions where tooling permits; forced GC is diagnostic, not a production behavior. Include repeated cycles and retained object paths.
2. Inspect detached DOM, closure references, event listeners, observers, intervals/timeouts, RAF callbacks, subscriptions, WebSocket connections, pending fetches, worker lifecycles, object URLs, caches and large buffers. Trace ownership and why resources remain reachable. Don't treat every retained object as a leak.
3. For GSAP/Lenis scope teardown to owner and verify no duplicated drivers. For Three.js dispose owned GPU resources and shared assets only when no consumers remain; renderer counters are not exact bytes. For editors/workers cancel/dispose using documented APIs and preserve active documents and shared models. Handle async completion after unmount safely.
4. Bound caches/queues and remove expired entries only with approved retention and correctness; do not clear user saves, session, history or required offline data to improve a memory graph. Abort stale requests where supported; preserve cancellation semantics and errors.

## Verify
Compare same repeated sequence before/after, counts, heap plateau/slope and resource ownership, not single snapshots. Test route return, rapid navigation, cancellation, error paths and long use. Report memory overhead of faster caches or buffers. If GPU/heap evidence is unavailable, mark suspected rather than confirmed. No global cleanup that kills other components; no unsafe force-GC or production restart without approval.
