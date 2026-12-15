# Lighthouse and PageSpeed Insights

## Tool choice
Use existing Lighthouse CLI/DevTools or approved PageSpeed Insights for public pages. PageSpeed Insights may combine lab Lighthouse results and available CrUX field data; label them separately. Do not submit staging/private/admin URLs or authenticated traces to external services without permission. Do not invent a live report when access is unavailable.

## Reproducible audit
- Run the project's production build with approved commands; verify target points to that build. Record browser/Lighthouse version, audit mode (navigation vs interaction/timespan where supported), throttling method, viewport, location, cache state and extension/device settings. Local and hosted PSI results may differ; do not compare their scores as if identical.
- Run repeated audits under comparable conditions, preserve every run and summarize central tendency/spread. Audit scoring and weights can change by version. Record metric values and diagnostics, not only a composite score. For an authenticated route use an approved local browser profile or synthetic account; sanitize trace/HAR exports and never export cookies/credentials.
- Navigation Lighthouse evaluates one controlled load; TBT is not directly measured field INP. Use interaction traces and field measurements separately. Coverage of a route is not coverage of every user state or breakpoint.

## Interpret opportunities
Inspect render-blocking dependencies, network waterfall, unused JS/CSS candidates, image sizing, long tasks, main-thread cost and LCP breakdown. Savings estimates overlap and are not additive promises. Confirm that "unused" code is not loaded later, dynamic classes are not lost and third-party scripts are required before proposing changes. Inspect SEO/accessibility/security regressions independently.

## Anti-gaming rules
Never detect Lighthouse user agents to serve stripped content; hide animations, remove analytics, block real functionality, change test-only output or manipulate scores. No hidden test exclusions or warm cache comparisons against a cold baseline. Device emulation is not actual device verification. Document missing metrics as NOT MEASURED and failed or blocked audits honestly.

Deliver route-by-route table with median lab metrics, raw report identifiers, field data availability, top verified bottlenecks and recommended actions. See [sources.md](sources.md).
