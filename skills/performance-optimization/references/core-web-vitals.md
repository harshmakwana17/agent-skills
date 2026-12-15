# Core Web Vitals

| Metric | Good | Needs improvement | Poor |
| --- | --- | --- | --- |
| LCP | <= 2.5 s | > 2.5 to 4 s | > 4 s |
| INP | <= 200 ms | > 200 to 500 ms | > 500 ms |
| CLS | <= 0.1 | > 0.1 to 0.25 | > 0.25 |

Use the 75th percentile of eligible field visits, mobile and desktop separately. All three metrics must meet good thresholds for a good CWV assessment. Verify current definitions from official guidance. CrUX is an eligible Chrome population aggregate, commonly a rolling 28-day window; URL-level data and origin-level data are not interchangeable. Insufficient data is not a pass. Field results lag releases; identify cohort, dates, sample availability and whether results cover the revision. RUM is optional and separately authorized; respect privacy and consent.

## LCP diagnosis
Identify the actual largest content candidate for each relevant viewport and navigation, not necessarily the hero image. Break image LCP into TTFB, resource load delay, resource load duration and element render delay. For text candidates consider fonts and render delay. Inspect preload/discovery, CSS background images, waterfall, compression, responsive dimensions, server delay and JS/CSS gating. Do not lazy-load an LCP image or hold it at opacity zero awaiting an optional animation. Preserve the approved appearance and motion: if the entrance behavior itself prevents meeting a target, present a tradeoff and request approval instead of silently deleting it.

## INP diagnosis
Use actual click, tap and keyboard interactions. Separate input delay, processing duration and presentation delay. Investigate blocking tasks, costly event handlers, synchronous parsing, React commits and layout work. Split/yield long work where safe, defer nonessential processing, move suitable computations off main thread while preserving ordering and error handling. INP reflects interactions over a page visit; lab TBT is a diagnostic signal, not an INP replacement. No interactions or unsupported instrumentation may yield no INP; do not record zero.

## CLS diagnosis
Inspect layout shift attribution and session windows, including late-loading assets, font swaps, inserted content and responsive transitions. Reserve dimensions for media, ads and async states; avoid moving existing content unexpectedly. Preserve scrolling and focus when lists update. Distinguish shifts excluded by the metric from actual perceived jank; user experience still matters. Test navigation, resize, interactions and hydration, not just initial load.

## Evidence
Record exact route, form factor, observation window, population, sample/availability, metric units, candidate/interaction, baseline/current traces and exclusions. Report TTFB, FCP, TBT and frame times separately. Never promise a 100 score or a field improvement from a single local run. See [sources.md](sources.md).
