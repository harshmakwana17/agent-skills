# Internal linking

- Map actual navigational links and contextual links across public indexable pages. Use semantic anchor with real `href`, descriptive destination text and correct accessible name. A click handler alone is not reliable crawl discovery. Keep approved routing and interaction behavior.
- Identify orphan pages by comparing registry/sitemap to crawl graph, not just pages absent from one navigation menu. Check broken links, redirects, canonical targets, link depth, repeated generic anchors and missing pagination paths. High-value pages should be reasonably discoverable without arbitrary link-count targets.
- Build topical hubs and meaningful related links based on user intent. Avoid sitewide keyword-stuffed links, footer link farms or irrelevant cross-linking. Preserve approved content; suggest specific insertion locations and exact anchor/URL pairs.
- For Webflow CMS, check dynamic collection relationships, empty references, link settings and published template outputs. For SPA use router link components that render real anchors. For breadcrumbs align visible hierarchy, URL and optional BreadcrumbList.

## Output and tests
Record source URL/section, current href/text, target status/canonical, proposed change, user value and approval. Test raw HTML and hydrated navigation, keyboard operation, actual destination, relative URL base and external link behavior. Confirm no protected links or tokens leak via public content. Review sampled shared components after change, not only one page. Do not remove existing links without explicit approval.
