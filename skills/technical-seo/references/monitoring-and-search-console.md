# Monitoring, Search Console and SEO drift

Use authorized existing data: Search Console, Bing Webmaster Tools, analytics, CrUX, logs or approved third-party reports. Verify property scope, account access, date window, data freshness, aggregation, dimensions and sampling. No credential requests in plaintext, no secret export, no new paid API or monitoring job without approval.

- Distinguish live test, crawled page, indexed page, submitted sitemap, selected canonical and search impressions. Search Console aggregates and may omit data; zero visible rows is not proof of zero searches. Track impressions, clicks, CTR, average position with context, conversions separately. Query position is not a fixed rank across users.
- Baseline snapshots of route registry, actual statuses, metadata, canonicals, robots, schema, sitemap, OG images, raw/rendered content and performance. Compare same environment and policy; flag SEO drift as real differences, not a guaranteed ranking change. Filter expected changes by approved release scope.
- Monitor authorized AI visibility observations per [GEO](ai-search-aeo-and-geo.md); distinguish live provider from proxy. Record platform, query, date, citation/mention and limitations. Do not invent dashboards or infer citations from crawler traffic.

## Report
Use actual exported evidence, comparable date ranges, release notes and possible confounders. Record anomaly, affected page, observation, confidence, likely cause and next check. Keep private metrics local/redacted. Suggest recurring review cadence if helpful but no scheduled automation or API calls until approved. Provider access unavailable: mark not verified and give exact manual check path.
