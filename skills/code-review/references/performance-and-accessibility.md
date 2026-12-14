# Performance and accessibility

## Performance review
Identify measurable hypotheses: expensive render paths, repeated network requests, bundle inflation, blocking scripts, poor loading strategy, image/video weights, layout shift, memory growth, heavy motion and slow queries. Record baseline build, device, browser, network, cache state, test data, route and workload. Compare like-for-like runs; report variability and sample count. Field metrics and lab results are different; do not infer Core Web Vitals compliance from source review or one lab run. No fake before/after percentages.

Check rendering and memoization cost rather than blanket recommendations. Assess code splitting in context of latency, hydration and navigation. Review query plans and network waterfalls using authorized tools. Route specialist profiling to Performance Optimization. Never remove approved motion or design merely to raise a score.

## Accessibility review
Check semantic HTML, meaningful names/labels, appropriate landmarks, heading structure, keyboard order, visible focus, dialogs/disclosures, contrast, zoom/reflow, reduced motion, error/status announcements and alternative text. Verify ARIA state against actual behavior. Ordinary nav disclosures should not be forced into application-menu roles. Modal dialogs trap focus and restore it; non-modal sidebars should not trap focus. Hidden content must not remain keyboard reachable.

## Evidence and limits
Use manual keyboard and responsive tests where available; automated tools catch only subsets. For contrast, test actual foreground/background states including hover/focus; do not guess from a screenshot. For motion, test reduce preference and normal entry/exit/reversals. Record browser/device and specific affected interaction. Mark screen-reader checks not run if unavailable. Do not declare WCAG conformance from lint or automated scores. Route full audit to Accessibility Audit with agreed target and scope.
