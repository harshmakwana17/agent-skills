# Performance Audit Methodology

## Controlled measurement protocol
1. Pin the revision, clean/dirty state, build command, production mode, tool/runtime versions and target URL. Capture an approved baseline before editing. Inspect commands and network effects before execution.
2. Fix device/hardware, viewport/DPR, browser version, power/thermal conditions, CPU and network throttling, region, user state, fixtures, route, workload and cache policy. Cold browser, warm browser, cold origin and warm origin are distinct conditions; document which cache layers are cleared. Do not purge live caches.
3. Use repeatable representative actions: navigation, filter, form, modal, editor input, scroll and route return. Separate first navigation from repeat navigation. Prefer at least three comparable lab runs as an initial default; increase repetitions if spread is large or expected gain small. Record raw values, median, min/max or IQR and sample count; use appropriate sample size for tail percentiles. Do not select only the best run.
4. Collect network waterfall, main thread and rendering trace, React commits, GPU/frame timing, heap trend, server timing and query plan as relevant. Profiling overhead can affect measurements; measure with/without instrumentation when needed. Do not equate source size or a profiler timing with production latency.
5. Tie symptoms to evidence. Form one hypothesis, specify an expected observable result and use a bounded safe experiment. Separate correlation, confirmed cause and untested suggestions. Prioritize by affected journeys, frequency, severity, confidence, cost and risk; use stable PERF IDs.
6. Prepare changes in reversible batches with acceptance targets and protected behavior. After approval, rerun the identical protocol; compare raw values and variability. If environments differ, mark incomparable and avoid percentage claims. Report negative deltas and tradeoffs, not just winners.

## Diagnostic selection
| Symptom | First evidence | Follow-up |
| --- | --- | --- |
| Slow first render | Waterfall, LCP candidate and TTFB | Resource discovery, transfer and render delay |
| Input lag | Interaction trace and long tasks | Event handler, rendering, worker/main-thread boundary |
| Scroll jank | Frame timeline and paint/layout | GSAP/Lenis lifecycle, GPU or main-thread limit |
| Growth after navigation | Heap snapshots and retained resources | Listener, DOM, timer and renderer ownership |
| Slow API | Per-request spans and queue time | Downstream/DB/network and concurrency |

## Comparison example (illustrative)
Same isolated build conditions, five runs each; median LCP 3.1 s to 2.4 s, absolute improvement 0.7 s, relative reduction about 23%. Record spread, candidate element, other metrics and tests; do not declare CWV field pass based on these lab values. If a baseline is zero, percentage change is undefined. If measurement is missing, record NOT MEASURED. See [regression-testing-and-verification.md](regression-testing-and-verification.md).
