# Ecommerce and faceted navigation

Inventory category, product, variant, collection, search, filter, pagination and checkout URLs. Identify user intent, product availability, real price/currency and locale. Public SEO must not expose carts, orders or user details. Preserve checkout and tracking behavior.

- Product pages: unique useful product information, actual images/alt, valid canonical, accessible variant selection, factual Product/Offer schema and approved real review data. Use appropriate variant modeling per platform; avoid invented ratings, sale prices or availability. Update markup and content together.
- Categories: descriptive useful content, crawlable product links and paginated URLs where needed; avoid infinite scroll as sole discovery method. Distinct useful pagination pages normally self-canonicalize; no blanket canonical to page one.
- Facets: inventory parameter combinations; intentionally index only useful distinct pages with real demand/value and sufficient inventory. Control unbounded sorting/filter combinations with approved URL design and crawler directives. Noindex must be fetchable; robots blocks cannot remove already indexed URLs alone. Avoid creating endless links or duplicate pages.
- Discontinued products: choose relevant successor permanent redirect, useful retained information, or correct 404/410 based on intent and policy; do not blanket redirect. Temporarily out-of-stock products may remain useful with truthful status.

## Verify
Sample canonical variants, filter combinations, empty results, pagination and unavailable items. Compare sitemap and internal links; verify raw HTML/structured data and actual purchase flow without real charges. Record eligibility separately from rich result display. Obtain approval for merchant feed/marketplace changes and production submissions. See [schema](structured-data-and-json-ld.md).
