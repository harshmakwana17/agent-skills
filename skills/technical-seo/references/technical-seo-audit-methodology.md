# Technical SEO audit methodology

## Evidence first
1. Identify business and user intent; inspect documentation and existing baseline. Inventory routes and shared templates, prioritize conversion-critical and high-traffic pages where evidence is available.
2. Inspect raw responses (status, redirect chain, response headers, document head and main content), then rendered DOM with JavaScript. Record URL, timestamp, environment, tool/version and sampling. Compare mobile/desktop and direct/navigation paths. Do not count challenge pages as real content.
3. Compare discovered URLs with sitemap, route registry, internal links and available Search Console/Bing records. Record submitted, discovered, crawled, indexed and selected canonical separately. A live fetch is not proof of indexing.
4. Check metadata, schema, rendering, security boundaries, content usefulness, AI access, social previews and performance. Delegate performance, accessibility or security depth to corresponding installed skills, if available.
5. Validate scanner flags by reproducing the condition. Trace shared template causes; keep affected URL examples and count/coverage. Separate observed facts, hypotheses, recommendations and unverified claims. Do not accept arbitrary word counts or third-party scores as ranking facts.

## Priority and decision
Use P0 for broad severe loss of discoverability or sensitive exposure, P1 for major blocking issues on important URLs, P2 for material localized defects, P3 for minor improvements, P4 for optional experiments. Severity reflects reach, business impact and dependencies, not a scanner label. Confidence is separate; flag security exposure without copying secrets. Fix root blockers first (e.g. accidental noindex before title polishing), then dependent improvements. Include estimated effort as a range only if grounded, affected files/routes, expected outcome, risk, rollback and exact retest.

## Reporting
Report audit coverage and excluded areas, passed/failed/needs review/not run/not applicable with rationale. Use separate evidence for ranking, impressions, clicks, conversions and AI citations; never combine into an invented ranking score. Present a dependency-ordered plan and request explicit approval. Verify approved changes against same baseline; see [verification](seo-regression-and-verification.md).

This methodology is independently written; the supplied Claude SEO project informs the breadth of checks and evidence-led prioritization. See [sources](sources.md).
