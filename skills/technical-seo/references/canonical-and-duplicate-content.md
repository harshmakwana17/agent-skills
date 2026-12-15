# Canonical and duplicate content

Choose intended preferred URL for each equivalent content group. A canonical is a hint, not a redirect or access control. Use absolute HTTPS canonical URLs, consistent with final host, slash, case and encoding policies. Distinct indexable pages normally self-reference; do not canonicalize all pages to home. Never invent canonical URLs for unknown records.

## Review
- Compare canonical link in raw HTML, rendered DOM and any HTTP Link header. Detect multiple/conflicting declarations, relative URL resolution, redirect targets, noindex targets, error pages and inappropriate cross-domain targets.
- Inventory www/non-www, http/https, trailing slash, query tracking, sorting/filtering, print variants, pagination, translated content and CMS duplicates. Decide which are equivalent based on actual content and intent. Distinct locale pages should normally retain locale-specific canonicals.
- Align internal links, sitemap, canonical and permanent redirects where URLs are consolidated. Use 301/308 only for true permanent moves; do not use robots disallow as canonicalization. Review query parameters for functionality and tracking preservation.
- Cross-domain syndication requires owner agreement and current provider guidance; canonical selection is not guaranteed. Duplicate content alone is not automatically a spam penalty.

## Verification
Record source URL, final URL, declared canonical, expected canonical, sampled content equivalence, indexing policy and engine-selected canonical if available. Compare before/after response and route navigation. Flag engine selection mismatch as observed, not necessarily immediate failure after release. Monitor later with authorization. Avoid bulk redirects or canonical changes without approved mapping and rollback.
