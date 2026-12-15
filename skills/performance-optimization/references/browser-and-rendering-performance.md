# Browser and Rendering Performance

## Trace the real journey
Capture a production-equivalent browser Performance recording of navigation and representative interactions. Annotate exact start/end, route, viewport, device, network and CPU settings. Inspect network initiators, timings, request priority, waterfall, transfer/decoded bytes, long tasks, event dispatch, style recalculation, layout, paint, compositing and frame intervals. Redact private headers and content before sharing evidence.

| Symptom | Check | Candidate action after approval |
| --- | --- | --- |
| Long resource chain | Initiator and critical path | Earlier discovery, remove unnecessary serial dependency |
| Input delayed | Long tasks overlapping input | Split work, yield, worker where compatible |
| Forced layout | Reads following writes in loop | Batch geometry reads, writes and cache valid dimensions |
| Dropped frames | Frame timeline, paint and GPU | Reduce expensive repeated layout/paint or shader work |
| Paint-heavy effects | Layer paint and compositing | Preserve effect with lower measured repaint cost |
| Excessive DOM | Actual style/layout cost | Simplify proven redundant nodes without semantic changes |

A 60 Hz display provides roughly 16.7 ms per frame; actual frame budgets depend on refresh rate and other work. Report distribution and missed frames, not just average FPS. CPU recording alone cannot prove GPU bottleneck. Long tasks generally exceed 50 ms; diagnose duration and interaction impact rather than treating every task equally.

Avoid forced synchronous layout: gather geometry before mutations, avoid read/write interleaving, schedule measured nonurgent work, invalidate cached geometry on actual resize/font/content change. Observer callbacks should be lightweight and lifecycle-scoped. Containment/content-visibility can alter sizing, focus or scrolling; validate semantics and reserve space. `will-change` and layers consume memory; use selectively, not globally. Transform/opacity often avoid layout but are not always cheap. Preserve animations, semantics and keyboard interactions.

Use a controlled counterfactual where possible, compare trace slices, and verify visually after every optimization. See [memory-and-resource-management.md](memory-and-resource-management.md).
